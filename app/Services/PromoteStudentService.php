<?php

namespace App\Services;

use App\Models\Registration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class PromoteStudentService
{
    private array $refs = [];

    /**
     * Promote a verified PPDB student registration to the Data Center (db_simponi).
     *
     * Skema disesuaikan dengan migrasi `backoffice`:
     * institutions, reference_values, users, persons, person_addresses,
     * person_contacts, person_families, students, student_previous_schools,
     * student_institutions, person_documents.
     */
    public function promote(Registration $registration): void
    {
        if ($registration->status !== 'verified') {
            throw new \Exception('Registrasi harus berstatus "verified" untuk dapat dipromosikan ke Data Center.');
        }

        if ($registration->is_synced_to_datacenter) {
            return;
        }

        $dc = DB::connection('datacenter');
        $this->loadReferences($dc);

        $promotedPayload = null;

        $dc->transaction(function () use ($dc, $registration, &$promotedPayload) {
            $now = now();

            $pasfotoDoc = DB::table('student_documents')
                ->where('user_id', $registration->user_id)
                ->where('document_type', 'pasfoto')
                ->where('status', 'verified')
                ->first();
            $photoPath = $pasfotoDoc ? $pasfotoDoc->file_path : null;

            // A. Lembaga tujuan di Data Center (prioritaskan SMKS-AMT)
            $institution = $dc->table('institutions')
                ->where('code', 'SMKS-AMT')
                ->whereNull('deleted_at')
                ->first()
                ?? $dc->table('institutions')
                    ->where('type', 'school')
                    ->where('level', 4)
                    ->where('is_active', true)
                    ->whereNull('deleted_at')
                    ->first();

            // B. Akun Login User di Data Center (users.id = bigint auto-increment)
            $user = $dc->table('users')
                ->where('email', $registration->email)
                ->orWhere('username', $registration->nisn)
                ->first();

            if (! $user) {
                $ppdbUser = DB::table('users')->where('id', $registration->user_id)->first();
                $passwordHash = $ppdbUser ? $ppdbUser->password : bcrypt('password123');

                $userId = $dc->table('users')->insertGetId([
                    'name' => $registration->nama_lengkap,
                    'username' => $registration->nisn,
                    'email' => $registration->email,
                    'password' => $passwordHash,
                    'is_active' => true,
                    'is_admin' => false,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            } else {
                $userId = $user->id;
            }

            // C. Person Record (persons.id = bigint auto-increment)
            $person = $dc->table('persons')
                ->where('nik', $registration->nik)
                ->whereNull('deleted_at')
                ->first();

            $genderId = $this->refId('GENDER', $registration->jenis_kelamin === 'L' ? 'MALE' : ($registration->jenis_kelamin === 'P' ? 'FEMALE' : null));
            $religionId = $this->mapReligion($registration->agama);
            $specialNeedsId = $this->refId('SPECIAL_NEEDS', 'NONE');

            if (! $person) {
                $personId = $dc->table('persons')->insertGetId([
                    'user_id' => $userId,
                    'full_name' => trim((string) $registration->nama_lengkap),
                    'nik' => $registration->nik,
                    'kk_number' => $registration->no_kk,
                    'birth_certificate_no' => $registration->no_akta,
                    'birth_place' => $registration->tempat_lahir,
                    'birth_date' => $registration->tanggal_lahir,
                    'gender_id' => $genderId,
                    'religion_id' => $religionId,
                    'special_needs_id' => $specialNeedsId,
                    'siblings_count' => $registration->jumlah_saudara,
                    'weight_kg' => $registration->berat_badan,
                    'height_cm' => $registration->tinggi_badan,
                    'head_circumference_cm' => $registration->lingkar_kepala,
                    'created_by' => 1,
                    'updated_by' => 1,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            } else {
                $personId = $person->id;
                $dc->table('persons')
                    ->where('id', $personId)
                    ->update([
                        'user_id' => $person->user_id ?: $userId,
                        'kk_number' => $person->kk_number ?: $registration->no_kk,
                        'birth_certificate_no' => $person->birth_certificate_no ?: $registration->no_akta,
                        'birth_place' => $person->birth_place ?: $registration->tempat_lahir,
                        'birth_date' => $person->birth_date ?: $registration->tanggal_lahir,
                        'gender_id' => $person->gender_id ?: $genderId,
                        'religion_id' => $person->religion_id ?: $religionId,
                        'special_needs_id' => $person->special_needs_id ?: $specialNeedsId,
                        'siblings_count' => $person->siblings_count ?? $registration->jumlah_saudara,
                        'weight_kg' => $person->weight_kg ?? $registration->berat_badan,
                        'height_cm' => $person->height_cm ?? $registration->tinggi_badan,
                        'head_circumference_cm' => $person->head_circumference_cm ?? $registration->lingkar_kepala,
                        'updated_by' => 1,
                        'updated_at' => $now,
                    ]);
            }

            // Sinkronkan person_id ke users bila belum terisi
            $dc->table('users')
                ->where('id', $userId)
                ->whereNull('person_id')
                ->update([
                    'person_id' => $personId,
                    'updated_at' => $now,
                ]);

            // D. Alamat Utama (person_addresses)
            $hasMainAddress = $dc->table('person_addresses')
                ->where('person_id', $personId)
                ->where('is_main', true)
                ->whereNull('deleted_at')
                ->exists();

            if (! $hasMainAddress) {
                $districtCode = $this->findDistrictCode($dc, $registration->kecamatan);
                $villageCode = $this->findVillageCode($dc, $registration->kelurahan, $districtCode);

                $dc->table('person_addresses')->insert([
                    'person_id' => $personId,
                    'residence_type_id' => $this->refId('RESIDENCE_TYPE', 'BERSAMA_ORTU'),
                    'label' => 'Alamat Utama',
                    'address' => $registration->alamat,
                    'rt' => mb_substr((string) $registration->rt, 0, 5),
                    'rw' => mb_substr((string) $registration->rw, 0, 5),
                    'hamlet' => $registration->dusun,
                    'district_code' => $districtCode,
                    'village_code' => $villageCode,
                    'postal_code' => mb_substr((string) $registration->kode_pos, 0, 10),
                    'is_main' => true,
                    'created_by' => 1,
                    'updated_by' => 1,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }

            // E. Kontak Utama (person_contacts)
            $contacts = [
                'MOBILE' => $registration->no_hp,
                'EMAIL' => $registration->email,
            ];
            foreach ($contacts as $typeCode => $value) {
                if (empty($value)) {
                    continue;
                }
                $typeId = $this->refId('CONTACT_TYPE', $typeCode);
                if (! $typeId) {
                    continue;
                }
                $existsContact = $dc->table('person_contacts')
                    ->where('person_id', $personId)
                    ->where('contact_type_id', $typeId)
                    ->where('is_main', true)
                    ->whereNull('deleted_at')
                    ->exists();
                if (! $existsContact) {
                    $dc->table('person_contacts')->insert([
                        'person_id' => $personId,
                        'contact_type_id' => $typeId,
                        'value' => $value,
                        'is_main' => true,
                        'created_by' => 1,
                        'updated_by' => 1,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }

            // F. Data Keluarga (person_families)
            $families = [
                'FATHER' => [
                    'name' => $registration->ayah_nama,
                    'nik' => $registration->ayah_nik,
                    'birth_year' => $registration->ayah_tahun_lahir,
                    'education' => $registration->ayah_pendidikan,
                    'occupation' => $registration->ayah_pekerjaan,
                    'income' => $registration->ayah_penghasilan,
                ],
                'MOTHER' => [
                    'name' => $registration->ibu_nama,
                    'nik' => $registration->ibu_nik,
                    'birth_year' => $registration->ibu_tahun_lahir,
                    'education' => $registration->ibu_pendidikan,
                    'occupation' => $registration->ibu_pekerjaan,
                    'income' => $registration->ibu_penghasilan,
                ],
                'GUARDIAN' => [
                    'name' => $registration->wali_nama,
                    'nik' => $registration->wali_nik,
                    'birth_year' => $registration->wali_tahun_lahir,
                    'education' => $registration->wali_pendidikan,
                    'occupation' => $registration->wali_pekerjaan,
                    'income' => $registration->wali_penghasilan,
                ],
            ];

            foreach ($families as $relCode => $fam) {
                if (empty($fam['name'])) {
                    continue;
                }
                $relId = $this->refId('RELATION_TYPE', $relCode);
                if (! $relId) {
                    continue;
                }
                $existsFam = $dc->table('person_families')
                    ->where('person_id', $personId)
                    ->where('relation_type_id', $relId)
                    ->whereNull('deleted_at')
                    ->exists();
                if (! $existsFam) {
                    $dc->table('person_families')->insert([
                        'person_id' => $personId,
                        'relation_type_id' => $relId,
                        'name' => $fam['name'],
                        'nik' => $fam['nik'],
                        'birth_year' => is_numeric($fam['birth_year']) ? (int) $fam['birth_year'] : null,
                        'education_id' => $this->mapEducation($fam['education']),
                        'occupation_id' => $this->mapOccupation($fam['occupation']),
                        'income_range_id' => $this->mapIncome($fam['income']),
                        'created_by' => 1,
                        'updated_by' => 1,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }

            // G. Master Siswa Data Center (students.id = bigint auto-increment)
            $student = $dc->table('students')
                ->where(function ($q) use ($personId, $registration) {
                    $q->where('person_id', $personId)
                        ->orWhere('nisn', $registration->nisn);
                })
                ->whereNull('deleted_at')
                ->first();

            $majorName = null;
            if ($registration->jurusan_id) {
                $jurusan = DB::table('jurusans')->where('id', $registration->jurusan_id)->first();
                if ($jurusan) {
                    $majorName = $jurusan->nama_jurusan;
                }
            }

            if (! $student) {
                $studentId = $dc->table('students')->insertGetId([
                    'person_id' => $personId,
                    'nipd' => $registration->nisn,
                    'nisn' => $registration->nisn,
                    'distance_to_school_km' => $registration->jarak_sekolah,
                    'skhun' => $registration->no_skhun,
                    'un_participant_number' => $registration->no_un,
                    'diploma_serial_number' => $registration->no_ijazah,
                    'is_kps_recipient' => ! empty($registration->no_kks),
                    'is_kip_recipient' => ! empty($registration->no_kip),
                    'kip_number' => $registration->no_kip,
                    'kks_number' => $registration->no_kks,
                    'created_by' => 1,
                    'updated_by' => 1,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            } else {
                $studentId = $student->id;
                $dc->table('students')
                    ->where('id', $studentId)
                    ->update([
                        'distance_to_school_km' => $student->distance_to_school_km ?? $registration->jarak_sekolah,
                        'skhun' => $student->skhun ?: $registration->no_skhun,
                        'un_participant_number' => $student->un_participant_number ?: $registration->no_un,
                        'diploma_serial_number' => $student->diploma_serial_number ?: $registration->no_ijazah,
                        'is_kip_recipient' => $student->is_kip_recipient || ! empty($registration->no_kip),
                        'kip_number' => $student->kip_number ?: $registration->no_kip,
                        'kks_number' => $student->kks_number ?: $registration->no_kks,
                        'updated_by' => 1,
                        'updated_at' => $now,
                    ]);
            }

            // H. Sekolah Asal (student_previous_schools)
            if (! empty($registration->asal_sekolah)) {
                $hasLastSchool = $dc->table('student_previous_schools')
                    ->where('student_id', $studentId)
                    ->where('is_last', true)
                    ->whereNull('deleted_at')
                    ->exists();
                if (! $hasLastSchool) {
                    $dc->table('student_previous_schools')->insert([
                        'student_id' => $studentId,
                        'school_name' => $registration->asal_sekolah,
                        'is_last' => true,
                        'created_by' => 1,
                        'updated_by' => 1,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }

            // I. Pendaftaran Lembaga Formal Aktif (student_institutions)
            if ($institution) {
                $hasActiveFormal = $dc->table('student_institutions')
                    ->where('student_id', $studentId)
                    ->where('is_formal', true)
                    ->where('is_active', true)
                    ->whereNull('deleted_at')
                    ->exists();

                if (! $hasActiveFormal) {
                    $dc->table('student_institutions')->insert([
                        'student_id' => $studentId,
                        'institution_id' => $institution->id,
                        'is_formal' => (bool) $institution->is_formal,
                        'enrollment_status_id' => $this->refId('ENROLLMENT_STATUS', 'ACTIVE'),
                        'entry_year' => (int) $now->year,
                        'entry_date' => $now->toDateString(),
                        'is_active' => true,
                        'notes' => $majorName ? "Promosi PPDB - Jurusan: {$majorName}" : 'Promosi PPDB',
                        'created_by' => 1,
                        'updated_by' => 1,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }

            // J. Pas Foto ke person_documents
            if (! empty($photoPath)) {
                $pasfotoTypeId = $this->refId('DOCUMENT_TYPE', 'PAS_FOTO');
                $hasPhoto = $dc->table('person_documents')
                    ->where('person_id', $personId)
                    ->where('file_path', $photoPath)
                    ->whereNull('deleted_at')
                    ->exists();
                if (! $hasPhoto) {
                    $dc->table('person_documents')->insert([
                        'person_id' => $personId,
                        'document_type_id' => $pasfotoTypeId,
                        'title' => 'Pas Foto PPDB',
                        'file_path' => $photoPath,
                        'is_verified' => true,
                        'created_by' => 1,
                        'updated_by' => 1,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }

            // K. Update tracking fields di record PPDB lokal
            $registration->update([
                'is_synced_to_datacenter' => true,
                'datacenter_student_id' => (string) $studentId,
            ]);

            $promotedPayload = [
                'central_person_id' => (int) $personId,
                'person_type' => 'STUDENT',
                'full_name' => trim((string) $registration->nama_lengkap),
                'gender' => $registration->jenis_kelamin === 'P' ? 'P' : 'L',
                'identity_number' => $registration->nisn ?: $registration->nik,
                'phone' => $registration->no_hp,
                'guardian_phone' => $registration->no_hp,
                'email' => $registration->email,
                'address' => $registration->alamat,
                'birth_place' => $registration->tempat_lahir,
                'birth_date' => $registration->tanggal_lahir,
                'religion' => $registration->agama,
                'entry_year' => (int) $now->year,
                'guardian_name' => $registration->ayah_nama ?: ($registration->ibu_nama ?: $registration->wali_nama),
                'unit_placement' => $registration->jenis_kelamin === 'P' ? 'Putri' : 'Putra',
                'status' => 'ACTIVE',
                'notes' => $majorName ? "Diterima PPDB - Jurusan: {$majorName}" : 'Diterima PPDB',
            ];
        });

        if ($promotedPayload !== null) {
            $this->pushToSmkPro($promotedPayload);
        }
    }

    private function pushToSmkPro(array $payload): void
    {
        if (! config('services.smk.enabled', true)) {
            return;
        }

        $baseUrl = rtrim((string) config('services.smk.sync_url'), '/');
        $secret = (string) config('services.smk.secret');

        if ($baseUrl === '' || $secret === '') {
            return;
        }

        try {
            $response = Http::timeout(5)
                ->withHeaders(['X-Datacenter-Secret' => $secret])
                ->post($baseUrl.'/person', $payload);

            if (! $response->successful()) {
                Log::warning('PromoteStudentService gagal sinkron ke SMK Pro', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                    'central_person_id' => $payload['central_person_id'] ?? null,
                ]);
            }
        } catch (\Throwable $e) {
            Log::warning('PromoteStudentService gagal terhubung ke SMK Pro: '.$e->getMessage());
        }
    }

    private function loadReferences($dc): void
    {
        $this->refs = [];
        $rows = $dc->table('reference_values as rv')
            ->join('reference_types as rt', 'rt.id', '=', 'rv.reference_type_id')
            ->select('rt.code as type_code', 'rv.code as val_code', 'rv.id')
            ->get();

        foreach ($rows as $r) {
            $this->refs[$r->type_code][$r->val_code] = $r->id;
        }
    }

    private function refId(string $type, ?string $code): ?int
    {
        if (! $code) {
            return null;
        }

        return $this->refs[$type][$code] ?? null;
    }

    private function findDistrictCode($dc, ?string $name): ?string
    {
        if (empty($name)) {
            return null;
        }

        try {
            return $dc->table('indonesia_districts')->where('name', 'ILIKE', trim($name))->value('code');
        } catch (\Throwable) {
            return null;
        }
    }

    private function findVillageCode($dc, ?string $name, ?string $districtCode): ?string
    {
        if (empty($name)) {
            return null;
        }

        try {
            $q = $dc->table('indonesia_villages')->where('name', 'ILIKE', trim($name));
            if ($districtCode) {
                $q->where('district_code', $districtCode);
            }

            return $q->value('code');
        } catch (\Throwable) {
            return null;
        }
    }

    private function mapReligion(?string $val): ?int
    {
        return match (Str::lower(trim((string) $val))) {
            'islam' => $this->refId('RELIGION', 'ISLAM'),
            'kristen' => $this->refId('RELIGION', 'CHRISTIAN'),
            'katolik' => $this->refId('RELIGION', 'CATHOLIC'),
            'hindu' => $this->refId('RELIGION', 'HINDU'),
            'buddha' => $this->refId('RELIGION', 'BUDDHISM'),
            'konghucu' => $this->refId('RELIGION', 'CONFUCIAN'),
            default => null,
        };
    }

    private function mapEducation(?string $val): ?int
    {
        $v = Str::lower(trim((string) $val));

        return match (true) {
            $v === 'tidak sekolah' => $this->refId('EDUCATION', 'TIDAK_SEKOLAH'),
            $v === 'putus sd' => $this->refId('EDUCATION', 'PUTUS_SD'),
            $v === 'paud' => $this->refId('EDUCATION', 'PAUD'),
            str_starts_with($v, 'tk') => $this->refId('EDUCATION', 'TK'),
            str_starts_with($v, 'sd') => $this->refId('EDUCATION', 'SD'),
            str_starts_with($v, 'smp'), str_contains($v, 'mts') => $this->refId('EDUCATION', 'SMP'),
            str_starts_with($v, 'sma'), str_contains($v, 'smk'), str_contains($v, 'ma') => $this->refId('EDUCATION', 'SMA'),
            $v === 'd1' => $this->refId('EDUCATION', 'D1'),
            $v === 'd2' => $this->refId('EDUCATION', 'D2'),
            $v === 'd3' => $this->refId('EDUCATION', 'D3'),
            $v === 'd4' => $this->refId('EDUCATION', 'D4'),
            $v === 's1' => $this->refId('EDUCATION', 'S1'),
            $v === 's2' => $this->refId('EDUCATION', 'S2'),
            $v === 's3' => $this->refId('EDUCATION', 'S3'),
            default => null,
        };
    }

    private function mapOccupation(?string $val): ?int
    {
        $v = Str::lower(trim((string) $val));

        return match (true) {
            $v === 'tidak bekerja', str_contains($v, 'ibu rumah tangga') => $this->refId('OCCUPATION', 'TIDAK_BEKERJA'),
            $v === 'nelayan' => $this->refId('OCCUPATION', 'NELAYAN'),
            str_contains($v, 'petani') => $this->refId('OCCUPATION', 'PETANI'),
            $v === 'peternak' => $this->refId('OCCUPATION', 'PETERNAK'),
            str_contains($v, 'pns'), str_contains($v, 'tni'), str_contains($v, 'polri') => $this->refId('OCCUPATION', 'PNS_TNI_POLRI'),
            str_contains($v, 'karyawan swasta') => $this->refId('OCCUPATION', 'KARYAWAN_SWASTA'),
            str_contains($v, 'pedagang kecil') => $this->refId('OCCUPATION', 'PEDAGANG_KECIL'),
            str_contains($v, 'pedagang besar') => $this->refId('OCCUPATION', 'PEDAGANG_BESAR'),
            $v === 'wiraswasta' => $this->refId('OCCUPATION', 'WIRASWASTA'),
            $v === 'wirausaha' => $this->refId('OCCUPATION', 'WIRAUSAHA'),
            str_contains($v, 'buruh') => $this->refId('OCCUPATION', 'BURUH'),
            $v === 'pensiunan' => $this->refId('OCCUPATION', 'PENSIUNAN'),
            str_contains($v, 'guru'), str_contains($v, 'pengajar'), str_contains($v, 'dosen') => $this->refId('OCCUPATION', 'TENAGA_PENGAJAR'),
            str_contains($v, 'meninggal') => $this->refId('OCCUPATION', 'MENINGGAL'),
            $v !== '' => $this->refId('OCCUPATION', 'LAINNYA'),
            default => null,
        };
    }

    private function mapIncome(?string $val): ?int
    {
        $v = Str::lower(trim((string) $val));

        return match (true) {
            str_contains($v, 'tidak berpenghasilan') => $this->refId('INCOME_RANGE', 'NONE'),
            str_contains($v, '500') && str_contains($v, 'kurang') => $this->refId('INCOME_RANGE', 'LT_500K'),
            str_contains($v, '500') && str_contains($v, '999') => $this->refId('INCOME_RANGE', '500K_1M'),
            str_contains($v, '1.000.000') && str_contains($v, '1.999') => $this->refId('INCOME_RANGE', '1M_2M'),
            str_contains($v, '2.000.000') => $this->refId('INCOME_RANGE', '2M_5M'),
            str_contains($v, '5.000.000') => $this->refId('INCOME_RANGE', '5M_20M'),
            str_contains($v, '20.000.000') => $this->refId('INCOME_RANGE', 'GT_20M'),
            default => null,
        };
    }
}
