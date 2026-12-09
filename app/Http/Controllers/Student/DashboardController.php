<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Registration;
use App\Models\Wave;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = auth()->user();
        $registration = Registration::with('jurusan')->where('user_id', $user->id)->first();
        $progress = $user->calculateProgress();

        $announcements = Announcement::where('is_active', true)
            ->latest()
            ->get()
            ->map(fn ($item) => [
                'id' => $item->id,
                'title' => $item->title,
                'content' => $item->content,
                'type' => $item->type,
                'document_url' => $item->document_path ? Storage::url($item->document_path) : null,
                'created_at_human' => $item->created_at?->diffForHumans(),
            ]);

        $activeWave = Wave::where('status', 'open')
            ->where('start_date', '<=', now())
            ->where('end_date', '>=', now())
            ->first();

        $remainingQuota = 0;
        if ($activeWave) {
            $usedQuota = Registration::where('wave_id', $activeWave->id)->count();
            $remainingQuota = max(0, $activeWave->quota - $usedQuota);
        }

        return Inertia::render('Student/Dashboard', [
            'registration' => $registration ? [
                'id' => $registration->id,
                'reg_number' => '#' . str_pad((string) $registration->id, 6, '0', STR_PAD_LEFT),
                'status' => $registration->status,
                'jurusan_name' => $registration->jurusan?->nama_jurusan,
            ] : null,
            'progress' => $progress,
            'announcements' => $announcements,
            'activeWave' => $activeWave ? [
                'id' => $activeWave->id,
                'name' => $activeWave->name,
                'quota' => $activeWave->quota,
                'start_date_formatted' => $activeWave->start_date?->format('d M'),
                'end_date_formatted' => $activeWave->end_date?->format('d M Y'),
            ] : null,
            'remainingQuota' => $remainingQuota,
        ]);
    }
}
