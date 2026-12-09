<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Registration;
use App\Models\StudentDocument;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class ActivityController extends Controller
{
    public function index(): Response
    {
        $regActivities = Registration::with('wave')
            ->latest()
            ->limit(25)
            ->get()
            ->map(fn ($reg) => [
                'id' => 'reg-' . $reg->id,
                'time' => $reg->created_at?->format('d M Y H:i'),
                'timestamp' => $reg->created_at?->timestamp ?? 0,
                'activity' => 'Mengirim formulir pendaftaran',
                'actor' => $reg->nama_lengkap,
                'meta' => $reg->wave?->name ?? 'PPDB',
                'level' => $reg->status === 'rejected' ? 'warning' : 'info',
            ]);

        $docActivities = StudentDocument::with('user')
            ->latest()
            ->limit(25)
            ->get()
            ->map(fn ($doc) => [
                'id' => 'doc-' . $doc->id,
                'time' => $doc->updated_at?->format('d M Y H:i'),
                'timestamp' => $doc->updated_at?->timestamp ?? 0,
                'activity' => 'Unggah dokumen: ' . strtoupper($doc->document_type),
                'actor' => $doc->user?->name ?? '-',
                'meta' => 'Status: ' . strtoupper($doc->status),
                'level' => $doc->status === 'rejected' ? 'warning' : 'info',
            ]);

        $userActivities = User::latest()
            ->limit(20)
            ->get()
            ->map(fn ($u) => [
                'id' => 'user-' . $u->id,
                'time' => $u->created_at?->format('d M Y H:i'),
                'timestamp' => $u->created_at?->timestamp ?? 0,
                'activity' => 'Registrasi akun portal',
                'actor' => $u->name,
                'meta' => $u->email,
                'level' => 'info',
            ]);

        $activities = $regActivities
            ->concat($docActivities)
            ->concat($userActivities)
            ->sortByDesc('timestamp')
            ->values()
            ->all();

        return Inertia::render('Admin/Activity/Index', [
            'activities' => $activities,
        ]);
    }
}
