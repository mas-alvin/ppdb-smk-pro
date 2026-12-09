<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\StudentDocument;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    public function index(): Response
    {
        $typeLabels = [
            'ijazah' => 'Ijazah Terakhir',
            'skhun' => 'SKHUN / SKL',
            'kk' => 'Kartu Keluarga',
            'akta' => 'Akta Kelahiran',
            'pasfoto' => 'Pas Foto 3x4',
        ];

        $documents = StudentDocument::with(['user.registration'])
            ->latest()
            ->get()
            ->map(fn ($doc) => [
                'id' => $doc->id,
                'applicant_name' => $doc->user?->registration?->nama_lengkap ?? $doc->user?->name ?? '-',
                'registration_id' => $doc->user?->registration?->id,
                'document_type' => $doc->document_type,
                'document_label' => $typeLabels[$doc->document_type] ?? strtoupper($doc->document_type),
                'status' => $doc->status,
                'file_url' => $doc->file_url,
                'created_at_formatted' => $doc->created_at?->format('d M Y H:i'),
            ]);

        return Inertia::render('Admin/Documents/Index', [
            'documents' => $documents,
        ]);
    }
}
