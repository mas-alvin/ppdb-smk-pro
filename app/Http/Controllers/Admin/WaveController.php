<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreWaveRequest;
use App\Http\Requests\Admin\UpdateWaveRequest;
use App\Models\Wave;
use App\Services\WaveService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class WaveController extends Controller
{
    protected $waveService;

    public function __construct(WaveService $waveService)
    {
        $this->waveService = $waveService;
    }

    public function index(): Response
    {
        $waves = $this->waveService->getAllWaves()->map(fn ($w) => [
            'id' => $w->id,
            'name' => $w->name,
            'start_date' => $w->start_date?->format('Y-m-d'),
            'end_date' => $w->end_date?->format('Y-m-d'),
            'start_date_formatted' => $w->start_date?->format('d M Y'),
            'end_date_formatted' => $w->end_date?->format('d M Y'),
            'quota' => (int) $w->quota,
            'registrations_count' => (int) ($w->registrations_count ?? 0),
            'status' => $w->status,
            'description' => $w->description,
        ]);

        return Inertia::render('Admin/Schedule/Index', [
            'waves' => $waves,
        ]);
    }

    public function store(StoreWaveRequest $request): RedirectResponse
    {
        try {
            $this->waveService->storeWave($request->validated());

            return back()->with('success', 'Gelombang baru berhasil ditambahkan.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function update(UpdateWaveRequest $request, Wave $schedule): RedirectResponse
    {
        try {
            $this->waveService->updateWave($schedule, $request->validated());

            return back()->with('success', 'Data gelombang berhasil diperbarui.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function destroy(Wave $schedule): RedirectResponse
    {
        try {
            $this->waveService->deleteWave($schedule);

            return back()->with('success', 'Gelombang berhasil dihapus.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}
