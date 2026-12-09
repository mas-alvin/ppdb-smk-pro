<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Registration;
use App\Models\StudentDocument;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $period = $request->query('period', 'weekly');

        return Inertia::render('Admin/Dashboard', $this->buildDashboardData($period));
    }

    public function stats(Request $request): JsonResponse
    {
        $period = $request->query('period', 'weekly');

        return response()->json([
            ...$this->buildDashboardData($period),
            'refreshedAt' => now()->format('H:i:s'),
        ]);
    }

    private function buildDashboardData(string $period): array
    {
        if (! in_array($period, ['weekly', 'monthly', 'yearly'], true)) {
            $period = 'weekly';
        }

        $kpiDefinitions = config('ppdb_admin.dashboard_kpis', []);

        $kpiValues = [
            'kpi_total_apps' => Registration::count(),
            'kpi_verified_docs' => StudentDocument::where('status', 'verified')->count(),
            'kpi_pending_review' => StudentDocument::where('status', 'pending')->count(),
            'kpi_rejected' => StudentDocument::where('status', 'rejected')->count(),
        ];

        $trend = $this->computeTrend($period);

        $distribution = Registration::select('status as label', DB::raw('count(*) as value'))
            ->groupBy('status')
            ->get()
            ->map(function ($item) {
                $colors = [
                    'pending' => 'bg-amber-400',
                    'verified' => 'bg-emerald-500',
                    'rejected' => 'bg-red-500',
                    'draft' => 'bg-slate-300',
                ];

                return [
                    'label' => strtoupper($item->label),
                    'value' => (int) $item->value,
                    'color' => $colors[$item->label] ?? 'bg-blue-500',
                ];
            })
            ->values()
            ->all();

        $activity = Registration::with(['user', 'wave'])
            ->latest()
            ->limit(10)
            ->get()
            ->map(fn ($reg) => [
                'id' => $reg->id,
                'actor' => $reg->nama_lengkap,
                'action' => 'mendaftar di ' . ($reg->wave->name ?? 'Gelombang Aktif'),
                'time' => $reg->created_at?->diffForHumans(),
            ])
            ->values()
            ->all();

        $logs = User::latest()
            ->limit(5)
            ->get()
            ->map(fn ($user) => [
                'id' => $user->id,
                'level' => 'info',
                'message' => 'Akun baru: ' . $user->name . ' (' . $user->email . ')',
                'time' => $user->created_at?->format('H:i:s'),
            ])
            ->values()
            ->all();

        $recentRegistrations = Registration::with(['jurusan', 'wave'])
            ->latest()
            ->limit(15)
            ->get()
            ->map(fn ($reg) => [
                'id' => $reg->id,
                'reg_number' => '#' . str_pad((string) $reg->id, 6, '0', STR_PAD_LEFT),
                'nama_lengkap' => $reg->nama_lengkap,
                'nisn' => $reg->nisn,
                'asal_sekolah' => $reg->asal_sekolah,
                'jurusan' => $reg->jurusan?->nama_jurusan ?? '-',
                'wave' => $reg->wave?->name ?? '-',
                'status' => $reg->status,
                'created_at_formatted' => $reg->created_at?->format('d M Y H:i'),
            ])
            ->values()
            ->all();

        return [
            'period' => $period,
            'kpis' => $kpiDefinitions,
            'kpiValues' => $kpiValues,
            'trend' => $trend,
            'distribution' => $distribution,
            'activity' => $activity,
            'logs' => $logs,
            'recentRegistrations' => $recentRegistrations,
        ];
    }

    private function computeTrend(string $period): array
    {
        if ($period === 'weekly') {
            $rows = Registration::where('created_at', '>=', now()->subDays(7))
                ->orderBy('created_at')
                ->get(['created_at'])
                ->groupBy(fn ($r) => $r->created_at->format('N'))
                ->map(fn ($items) => [
                    'label' => $items->first()->created_at->format('D'),
                    'value' => $items->count(),
                ])
                ->values()
                ->all();
        } elseif ($period === 'monthly') {
            $rows = Registration::where('created_at', '>=', now()->subMonths(6))
                ->orderBy('created_at')
                ->get(['created_at'])
                ->groupBy(fn ($r) => $r->created_at->format('Y-m'))
                ->map(fn ($items) => [
                    'label' => $items->first()->created_at->format('M'),
                    'value' => $items->count(),
                ])
                ->values()
                ->all();
        } else {
            $rows = Registration::where('created_at', '>=', now()->subYears(5))
                ->orderBy('created_at')
                ->get(['created_at'])
                ->groupBy(fn ($r) => $r->created_at->format('Y'))
                ->map(fn ($items, $year) => [
                    'label' => (string) $year,
                    'value' => $items->count(),
                ])
                ->values()
                ->all();
        }

        if (empty($rows)) {
            return [['label' => 'No Data', 'value' => 0]];
        }

        return $rows;
    }
}
