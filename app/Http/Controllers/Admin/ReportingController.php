<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Registration;
use App\Models\StudentDocument;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ReportingController extends Controller
{
    public function index(Request $request): Response
    {
        $from = $request->query('from', now()->subDays(30)->format('Y-m-d'));
        $to = $request->query('to', now()->format('Y-m-d'));

        return Inertia::render('Admin/Reporting/Index', $this->buildReportData($from, $to));
    }

    public function data(Request $request): JsonResponse
    {
        $from = $request->query('from', now()->subDays(30)->format('Y-m-d'));
        $to = $request->query('to', now()->format('Y-m-d'));

        return response()->json($this->buildReportData($from, $to));
    }

    private function buildReportData(string $from, string $to): array
    {
        $regQuery = Registration::query()
            ->whereDate('created_at', '>=', $from)
            ->whereDate('created_at', '<=', $to);

        $docQuery = StudentDocument::query()
            ->whereDate('created_at', '>=', $from)
            ->whereDate('created_at', '<=', $to);

        $kpis = config('ppdb_admin.dashboard_kpis', []);
        $kpiValues = [
            'kpi_total_apps' => (clone $regQuery)->count(),
            'kpi_verified_docs' => (clone $docQuery)->where('status', 'verified')->count(),
            'kpi_pending_review' => (clone $docQuery)->where('status', 'pending')->count(),
            'kpi_rejected' => (clone $docQuery)->where('status', 'rejected')->count(),
        ];

        $trend = (clone $regQuery)
            ->orderBy('created_at')
            ->get(['created_at'])
            ->groupBy(fn ($r) => $r->created_at->format('Y-m-d'))
            ->map(fn ($items, $date) => [
                'label' => \Carbon\Carbon::parse($date)->format('d M'),
                'value' => $items->count(),
            ])
            ->values()
            ->all();

        if (empty($trend)) {
            $trend = [['label' => 'No Data', 'value' => 0]];
        }

        $distribution = (clone $regQuery)
            ->select('status as label', DB::raw('count(*) as value'))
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

        $rows = (clone $regQuery)
            ->with(['jurusan', 'wave'])
            ->latest()
            ->get()
            ->map(fn ($reg) => [
                'id' => $reg->id,
                'reg_number' => '#' . str_pad((string) $reg->id, 6, '0', STR_PAD_LEFT),
                'nama_lengkap' => $reg->nama_lengkap,
                'nisn' => $reg->nisn,
                'jurusan' => $reg->jurusan?->nama_jurusan ?? '-',
                'wave' => $reg->wave?->name ?? '-',
                'status' => $reg->status,
                'created_at_formatted' => $reg->created_at?->format('d M Y H:i'),
            ])
            ->values()
            ->all();

        return [
            'from' => $from,
            'to' => $to,
            'kpis' => $kpis,
            'kpiValues' => $kpiValues,
            'trend' => $trend,
            'distribution' => $distribution,
            'rows' => $rows,
        ];
    }
}
