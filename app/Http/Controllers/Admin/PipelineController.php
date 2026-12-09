<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreStageRequest;
use App\Http\Requests\Admin\UpdateStageRequest;
use App\Models\Stage;
use App\Services\PipelineService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PipelineController extends Controller
{
    protected $pipelineService;

    public function __construct(PipelineService $pipelineService)
    {
        $this->pipelineService = $pipelineService;
    }

    public function index(): Response
    {
        $stages = Stage::orderBy('order')->get()->map(fn ($s) => [
            'id' => $s->id,
            'key' => $s->key,
            'label' => $s->label,
            'description' => $s->description,
            'start_date' => $s->start_date?->format('Y-m-d'),
            'end_date' => $s->end_date?->format('Y-m-d'),
            'start_date_formatted' => $s->start_date?->format('d M Y'),
            'end_date_formatted' => $s->end_date?->format('d M Y'),
            'is_active' => (bool) $s->is_active,
            'order' => $s->order,
        ]);

        return Inertia::render('Admin/Pipeline/Index', [
            'stages' => $stages,
        ]);
    }

    public function store(StoreStageRequest $request): RedirectResponse
    {
        try {
            $this->pipelineService->storeStage($request->validated());

            return back()->with('success', 'Alur baru berhasil ditambahkan.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function update(UpdateStageRequest $request, Stage $stage): RedirectResponse
    {
        try {
            $this->pipelineService->updateStage($stage, $request->validated());

            return back()->with('success', 'Konfigurasi tahap berhasil diperbarui.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function toggleStatus(Stage $stage): RedirectResponse
    {
        $this->pipelineService->toggleStatus($stage);

        return back()->with('success', 'Status tahap berhasil diubah.');
    }
}
