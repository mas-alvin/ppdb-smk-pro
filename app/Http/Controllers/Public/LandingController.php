<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Jurusan;
use App\Models\Registration;
use App\Models\Wave;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LandingController extends Controller
{
    public function index(): Response
    {
        $jurusans = Jurusan::where('is_active', true)
            ->orderBy('id')
            ->get(['id', 'nama_jurusan', 'kode_jurusan', 'deskripsi']);

        $activeWave = Wave::where('status', 'open')
            ->orderBy('start_date')
            ->first();

        return Inertia::render('Welcome', [
            'jurusans' => $jurusans,
            'activeWave' => $activeWave ? [
                'name' => $activeWave->name,
                'start_date_formatted' => $activeWave->start_date?->translatedFormat('d M Y'),
                'end_date_formatted' => $activeWave->end_date?->translatedFormat('d M Y'),
            ] : null,
        ]);
    }

    public function checkStatus(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'query' => ['required', 'string', 'max:50'],
        ], [
            'query.required' => 'Nomor pendaftaran atau NISN wajib diisi.',
        ]);

        $rawQuery = trim($validated['query']);
        $cleanId = ltrim(preg_replace('/[^0-9]/', '', $rawQuery), '0');

        $registration = Registration::with(['jurusan', 'wave'])
            ->where('nisn', $rawQuery)
            ->when($cleanId !== '', function ($q) use ($cleanId) {
                $q->orWhere('id', (int) $cleanId);
            })
            ->first();

        if (! $registration) {
            return response()->json([
                'found' => false,
                'message' => 'Data pendaftaran dengan nomor atau NISN tersebut tidak ditemukan.',
            ], 404);
        }

        $statusLabel = match ($registration->status) {
            'verified' => 'Terverifikasi / Lulus Seleksi Berkas',
            'rejected' => 'Ditolak / Perlu Perbaikan',
            default => 'Menunggu Verifikasi Panitia',
        };

        return response()->json([
            'found' => true,
            'registration' => [
                'reg_number' => '#' . str_pad((string) $registration->id, 6, '0', STR_PAD_LEFT),
                'nama_lengkap' => $registration->nama_lengkap,
                'nisn' => $registration->nisn,
                'status' => $registration->status,
                'status_label' => $statusLabel,
                'jurusan' => $registration->jurusan?->nama_jurusan ?? '-',
                'wave' => $registration->wave?->name ?? '-',
                'catatan_admin' => $registration->catatan_admin,
                'updated_at' => $registration->updated_at?->format('d M Y H:i') . ' WIB',
            ],
        ]);
    }
}
