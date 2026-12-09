<?php

namespace App\Http\Controllers;

use App\Http\Requests\Students\StoreRegistrationRequest;
use App\Models\Jurusan;
use App\Models\Registration;
use App\Models\Wave;
use App\Services\DocumentService;
use App\Services\PromoteStudentService;
use App\Services\RegistrationService;
use Barryvdh\DomPDF\Facade\Pdf;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RegistrationController extends Controller
{
    protected $registrationService;

    public function __construct(RegistrationService $registrationService)
    {
        $this->registrationService = $registrationService;
    }

    /**
     * Download registration proof as PDF.
     */
    public function downloadProof()
    {
        $user = auth()->user();
        $registration = $this->registrationService->getRegistrationByUserId($user->id);

        if (! $registration) {
            return back()->with('error', 'Data pendaftaran tidak ditemukan.');
        }

        $registration->load(['jurusan', 'wave']);

        $pdf = Pdf::loadView('pages.students.registration-proof', compact('registration'));

        return $pdf->download('Bukti-Pendaftaran-' . $registration->nisn . '.pdf');
    }

    /**
     * Show the form for creating a new registration or display existing data.
     */
    public function create(): Response
    {
        $user = auth()->user();
        $registration = $this->registrationService->getRegistrationByUserId($user->id);

        if ($registration) {
            $registration->load(['jurusan', 'wave']);
        }

        $activeWave = Wave::where('status', 'open')
            ->whereDate('start_date', '<=', today())
            ->whereDate('end_date', '>=', today())
            ->first();

        $jurusans = Jurusan::where('is_active', true)->get(['id', 'nama_jurusan', 'kode_jurusan']);

        return Inertia::render('Student/Wizard', [
            'registration' => $registration ? [
                ...$registration->toArray(),
                'jurusan_name' => $registration->jurusan?->nama_jurusan,
                'tanggal_lahir_formatted' => $registration->tanggal_lahir
                    ? \Carbon\Carbon::parse($registration->tanggal_lahir)->format('d M Y')
                    : '-',
                'created_at_formatted' => $registration->created_at?->format('d M Y'),
            ] : null,
            'jurusans' => $jurusans,
            'activeWave' => $activeWave ? [
                'id' => $activeWave->id,
                'name' => $activeWave->name,
                'is_full' => $activeWave->isFull(),
                'ends_in_human' => $activeWave->end_date?->endOfDay()->diffForHumans(),
            ] : null,
        ]);
    }

    /**
     * Store a newly created registration in storage.
     */
    public function store(StoreRegistrationRequest $request): RedirectResponse
    {
        try {
            $this->registrationService->createRegistration(
                $request->validated(),
                auth()->id()
            );

            return redirect()->route('student.dashboard')
                ->with('success', 'Pendaftaran Anda berhasil dikirim! Silakan tunggu proses verifikasi.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage())->withInput();
        }
    }

    /**
     * Display all registrations for admin.
     */
    public function index(): Response
    {
        $registrations = Registration::with(['user', 'jurusan', 'wave'])
            ->latest()
            ->get()
            ->map(fn ($reg) => [
                'id' => $reg->id,
                'reg_number' => '#' . str_pad((string) $reg->id, 6, '0', STR_PAD_LEFT),
                'nama_lengkap' => $reg->nama_lengkap,
                'nisn' => $reg->nisn,
                'nik' => $reg->nik,
                'asal_sekolah' => $reg->asal_sekolah,
                'jurusan' => $reg->jurusan?->nama_jurusan ?? '-',
                'wave' => $reg->wave?->name ?? '-',
                'status' => $reg->status,
                'is_synced_to_datacenter' => (bool) $reg->is_synced_to_datacenter,
                'created_at' => $reg->created_at?->toIso8601String(),
                'created_at_formatted' => $reg->created_at?->format('d M Y H:i'),
            ]);

        return Inertia::render('Admin/Registrations/Index', [
            'registrations' => $registrations,
        ]);
    }

    public function exportPdf()
    {
        $registrations = $this->registrationService->getAllRegistrations();
        $pdf = Pdf::loadView('pages.admin.registrations.export-pdf', compact('registrations'))
            ->setPaper('a4', 'landscape');

        return $pdf->download('Daftar-Pendaftar-PPDB-' . now()->format('Y-m-d') . '.pdf');
    }

    /**
     * Display the specified registration for admin.
     */
    public function show(int $id): Response
    {
        $registration = Registration::with(['user.documents', 'jurusan', 'wave'])->findOrFail($id);

        $documentTypes = [
            'ijazah' => 'Ijazah Terakhir',
            'skhun' => 'SKHUN / Surat Keterangan Lulus',
            'kk' => 'Kartu Keluarga',
            'akta' => 'Akta Kelahiran',
            'pasfoto' => 'Pas Foto 3x4',
        ];

        $documentsByType = $registration->user?->documents
            ?->keyBy('document_type')
            ->map(fn ($doc) => [
                'id' => $doc->id,
                'document_type' => $doc->document_type,
                'status' => $doc->status,
                'admin_note' => $doc->admin_note,
                'file_url' => $doc->file_url,
            ]) ?? collect();

        return Inertia::render('Admin/Registrations/Show', [
            'registration' => [
                ...$registration->toArray(),
                'jurusan_name' => $registration->jurusan?->nama_jurusan ?? 'BELUM MEMILIH',
                'wave_name' => $registration->wave?->name ?? '-',
                'documents' => $documentsByType,
            ],
            'documentTypes' => $documentTypes,
        ]);
    }

    /**
     * Update the status of a registration.
     */
    public function updateStatus(Request $request, int $id): RedirectResponse
    {
        try {
            $request->validate([
                'status' => 'required|in:verified,rejected',
                'catatan_admin' => 'nullable|string',
            ]);

            if ($request->status === 'verified') {
                $registration = Registration::findOrFail($id);
                $requiredDocs = ['ijazah', 'skhun', 'kk', 'akta', 'pasfoto'];
                $uploadedDocs = $registration->user->documents()
                    ->where('status', 'verified')
                    ->pluck('document_type')
                    ->toArray();

                $missing = array_diff($requiredDocs, $uploadedDocs);
                if (count($missing) > 0) {
                    return back()->with('error', 'Tidak dapat menyetujui pendaftaran. Ada dokumen yang belum diunggah atau belum diverifikasi: ' . implode(', ', $missing));
                }
            }

            $result = $this->registrationService->updateStatus(
                $id,
                $request->status,
                $request->catatan_admin
            );

            // Berikan feedback yang sesuai berdasarkan hasil
            if ($result['status_updated'] && $result['sync_success']) {
                return back()->with('success', 'Status pendaftaran berhasil diperbarui dan data berhasil disinkronkan ke Data Center.')
                    ->with('active_tab', 'identitas');
            } elseif ($result['status_updated'] && $result['sync_error']) {
                return back()->with('warning', 'Status berhasil diubah ke VERIFIED, tetapi sinkronisasi ke Data Center gagal: ' . $result['sync_error'] . '. Gunakan tombol "SINKRONKAN KE DATA CENTER" untuk mencoba lagi.')
                    ->with('active_tab', 'identitas');
            } else {
                return back()->with('success', 'Status pendaftaran berhasil diperbarui.')
                    ->with('active_tab', 'identitas');
            }
        } catch (Exception $e) {
            return back()->with('error', 'Gagal memperbarui status: ' . $e->getMessage())
                ->with('active_tab', 'identitas');
        }
    }

    /**
     * Update the status of an individual document.
     */
    public function updateDocumentStatus(Request $request, int $documentId, DocumentService $documentService): RedirectResponse
    {
        try {
            $request->validate([
                'status' => 'required|in:verified,rejected',
                'admin_note' => 'nullable|string',
            ]);

            $documentService->updateDocumentStatus(
                $documentId,
                $request->status,
                $request->admin_note
            );

            return back()->with('success', 'Status dokumen berhasil diperbarui.')
                ->with('active_tab', 'dokumen');
        } catch (Exception $e) {
            return back()->with('error', 'Gagal memperbarui dokumen: ' . $e->getMessage())
                ->with('active_tab', 'dokumen');
        }
    }

    /**
     * Manually promote a verified registration to the Data Center.
     */
    public function manualPromote(int $id): RedirectResponse
    {
        try {
            $registration = Registration::findOrFail($id);

            app(PromoteStudentService::class)->promote($registration);

            return back()->with('success', 'Pendaftaran berhasil disinkronkan ke Data Center.')
                ->with('active_tab', 'identitas');
        } catch (Exception $e) {
            return back()->with('error', 'Gagal menyinkronkan data ke Data Center: ' . $e->getMessage())
                ->with('active_tab', 'identitas');
        }
    }
}
