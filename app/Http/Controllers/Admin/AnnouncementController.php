<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreAnnouncementRequest;
use App\Models\Announcement;
use App\Services\AnnouncementService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AnnouncementController extends Controller
{
    protected $announcementService;

    public function __construct(AnnouncementService $announcementService)
    {
        $this->announcementService = $announcementService;
    }

    public function index(): Response
    {
        $announcements = Announcement::latest()
            ->get()
            ->map(fn ($item) => [
                'id' => $item->id,
                'title' => $item->title,
                'content' => $item->content,
                'type' => $item->type,
                'is_active' => (bool) $item->is_active,
                'document_path' => $item->document_path,
                'document_url' => $item->document_path ? Storage::url($item->document_path) : null,
                'created_at_formatted' => $item->created_at?->format('d M Y'),
            ]);

        return Inertia::render('Admin/Content/Index', [
            'announcements' => $announcements,
        ]);
    }

    public function store(StoreAnnouncementRequest $request): RedirectResponse
    {
        try {
            $data = $request->validated();
            $data['user_id'] = auth()->id();

            $this->announcementService->storeAnnouncement($data);

            return back()->with('success', 'Pengumuman berhasil diterbitkan.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function update(StoreAnnouncementRequest $request, Announcement $content): RedirectResponse
    {
        try {
            $this->announcementService->updateAnnouncement($content, $request->validated());

            return back()->with('success', 'Pengumuman berhasil diperbarui.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function destroy(Announcement $content): RedirectResponse
    {
        try {
            $this->announcementService->deleteAnnouncement($content);

            return back()->with('success', 'Pengumuman berhasil dihapus.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function toggleStatus(Announcement $content): RedirectResponse
    {
        $this->announcementService->toggleStatus($content);

        return back()->with('success', 'Status pengumuman berhasil diubah.');
    }
}
