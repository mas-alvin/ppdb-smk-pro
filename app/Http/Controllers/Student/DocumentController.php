<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Services\DocumentService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    protected $documentService;

    public function __construct(DocumentService $documentService)
    {
        $this->documentService = $documentService;
    }

    /**
     * Tampilkan halaman dokumen siswa.
     */
    public function index(): Response
    {
        $user = auth()->user();

        $documents = $user->documents()
            ->get()
            ->keyBy('document_type')
            ->map(fn ($doc) => [
                'id' => $doc->id,
                'document_type' => $doc->document_type,
                'status' => $doc->status,
                'admin_note' => $doc->admin_note,
                'file_url' => $doc->file_url,
                'updated_at_human' => $doc->updated_at?->diffForHumans(),
            ]);

        return Inertia::render('Student/Documents', [
            'documents' => $documents,
            'hasRegistration' => (bool) $user->registration,
        ]);
    }

    /**
     * Tangani proses unggah dokumen.
     */
    public function store(Request $request): RedirectResponse
    {
        try {
            $user = auth()->user();

            if (! $user->registration) {
                throw new Exception('Anda harus menyelesaikan pengisian formulir pendaftaran terlebih dahulu.');
            }

            $request->validate([
                'document_type' => 'required|in:ijazah,skhun,kk,akta,pasfoto',
                'file' => 'required|file|mimes:pdf,jpg,jpeg,png',
            ]);

            $this->documentService->uploadDocument(
                $user->id,
                $request->document_type,
                $request->file('file')
            );

            return back()->with('success', 'Dokumen berhasil diunggah dan sedang menunggu verifikasi.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}
