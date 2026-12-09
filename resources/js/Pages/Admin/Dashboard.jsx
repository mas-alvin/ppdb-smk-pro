import React, { useMemo, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
    BarChart2,
    Calendar,
    Clock,
    Eye,
    PieChart as PieChartIcon,
    RefreshCw,
    ScrollText,
    TrendingUp,
    User,
} from 'lucide-react';
import AdminLayout from '../../Layouts/AdminLayout';
import StatCard from '../../components/StatCard';
import DataTable from '../../components/DataTable';
import { setDashboardPeriod } from '../../store/slices/adminFilterSlice';

function BarTrendChart({ points = [] }) {
    const maxVal = Math.max(10, ...points.map((p) => Number(p.value) || 0));
    const ticks = [
        0,
        Math.round(maxVal * 0.25),
        Math.round(maxVal * 0.5),
        Math.round(maxVal * 0.75),
        maxVal,
    ];

    return (
        <div className="w-full">
            <div className="flex gap-3 items-stretch h-56">
                {/* Y Axis */}
                <div className="flex flex-col justify-between text-[10px] font-medium text-slate-400 py-1 pr-1 text-right select-none">
                    {[...ticks].reverse().map((t, i) => (
                        <span key={i}>{t}</span>
                    ))}
                </div>

                {/* Chart Grid & Bars */}
                <div className="flex-1 relative border-l border-b border-slate-200 flex items-end justify-around gap-3 px-3 pt-2">
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                        {ticks.map((_, i) => (
                            <div key={i} className="w-full border-t border-dashed border-slate-100" />
                        ))}
                    </div>

                    {points.map((p, idx) => {
                        const val = Number(p.value) || 0;
                        const pct = Math.max(4, Math.round((val / maxVal) * 100));
                        const barColor = idx % 2 === 0 ? 'bg-blue-600' : 'bg-emerald-500';
                        return (
                            <div
                                key={idx}
                                className="relative z-10 flex-1 max-w-[46px] h-full flex flex-col justify-end items-center group"
                            >
                                <span className="text-[10px] font-bold text-slate-600 mb-1 opacity-80 group-hover:opacity-100">
                                    {val}
                                </span>
                                <div
                                    className={`w-full rounded-t-sm ${barColor} transition-all duration-300 group-hover:opacity-85`}
                                    style={{ height: `${pct}%` }}
                                    title={`${p.label}: ${val} pendaftar`}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* X Axis Labels */}
            <div className="flex gap-3 pl-7 mt-2">
                <div className="flex-1 flex justify-around gap-3 px-3">
                    {points.map((p, idx) => (
                        <span
                            key={idx}
                            className="flex-1 max-w-[46px] text-center text-[11px] font-medium text-slate-500 truncate"
                        >
                            {p.label}
                        </span>
                    ))}
                </div>
            </div>

            {/* Legend */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                        <span className="size-2.5 rounded-full bg-blue-600 inline-block" />
                        Pendaftar Periode Ganjil
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium">
                        <span className="size-2.5 rounded-full bg-emerald-500 inline-block" />
                        Pendaftar Periode Genap
                    </span>
                </div>
                <span className="hidden sm:inline text-slate-400">
                    Gaya visual: TanStack Charts Bar Grammar
                </span>
            </div>
        </div>
    );
}

const DONUT_PALETTE = [
    { stroke: '#8b5cf6', dot: 'bg-violet-500' },
    { stroke: '#3b82f6', dot: 'bg-blue-500' },
    { stroke: '#10b981', dot: 'bg-emerald-500' },
    { stroke: '#f59e0b', dot: 'bg-amber-500' },
    { stroke: '#ef4444', dot: 'bg-red-500' },
];

function InteractiveDonutChart({ segments = [], totalApps = 0 }) {
    const [activeIdx, setActiveIdx] = useState(null);
    const total = Math.max(
        1,
        segments.reduce((sum, s) => sum + (Number(s.value) || 0), 0)
    );
    const radius = 58;
    const circumference = 2 * Math.PI * radius;

    let cumulativePct = 0;

    return (
        <div className="flex flex-col items-center justify-between h-full">
            <div className="relative size-48 flex items-center justify-center my-2">
                <svg viewBox="0 0 160 160" className="size-full -rotate-90">
                    <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="none"
                        stroke="#f1f5f9"
                        strokeWidth="22"
                    />
                    {segments.map((seg, idx) => {
                        const val = Number(seg.value) || 0;
                        const fraction = val / total;
                        const dashArray = `${fraction * circumference} ${circumference}`;
                        const dashOffset = -cumulativePct * circumference;
                        cumulativePct += fraction;
                        const palette = DONUT_PALETTE[idx % DONUT_PALETTE.length];

                        return (
                            <circle
                                key={seg.label}
                                cx="80"
                                cy="80"
                                r={radius}
                                fill="none"
                                stroke={palette.stroke}
                                strokeWidth={activeIdx === idx ? '26' : '22'}
                                strokeDasharray={dashArray}
                                strokeDashoffset={dashOffset}
                                className="transition-all duration-300 cursor-pointer"
                                onMouseEnter={() => setActiveIdx(idx)}
                                onMouseLeave={() => setActiveIdx(null)}
                            />
                        );
                    })}
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                    <span className="text-3xl font-extrabold text-slate-900">
                        {activeIdx !== null && segments[activeIdx]
                            ? segments[activeIdx].value
                            : totalApps}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5">
                        {activeIdx !== null && segments[activeIdx]
                            ? segments[activeIdx].label
                            : 'PENDAFTAR'}
                    </span>
                </div>
            </div>

            <div className="w-full flex flex-wrap items-center justify-center gap-2 pt-3 border-t border-slate-100">
                {segments.length > 0 ? (
                    segments.map((seg, idx) => {
                        const palette = DONUT_PALETTE[idx % DONUT_PALETTE.length];
                        const isSelected = activeIdx === idx;
                        return (
                            <button
                                key={seg.label}
                                type="button"
                                onMouseEnter={() => setActiveIdx(idx)}
                                onMouseLeave={() => setActiveIdx(null)}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-all ${
                                    isSelected
                                        ? 'bg-slate-900 text-white'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                            >
                                <span className={`size-2 rounded-full ${palette.dot}`} />
                                <span>{seg.label}</span>
                                <span className="opacity-70">({seg.value})</span>
                            </button>
                        );
                    })
                ) : (
                    <p className="text-xs text-slate-400 italic">Belum ada distribusi data</p>
                )}
            </div>
        </div>
    );
}

const KPI_META = [
    { tone: 'blue', unit: 'Siswa', hint: 'Total pendaftar masuk' },
    { tone: 'purple', unit: 'Berkas', hint: 'Berkas valid & disetujui' },
    { tone: 'emerald', unit: 'Berkas', hint: 'Antrian verifikasi admin' },
    { tone: 'amber', unit: 'Berkas', hint: 'Perlu perbaikan siswa' },
];

export default function Dashboard(initialProps) {
    const { appSettings } = usePage().props;
    const dispatch = useDispatch();
    const period = useSelector((state) => state.adminFilter.dashboardPeriod);

    const { data, isFetching, refetch } = useQuery({
        queryKey: ['admin-dashboard-stats', period],
        queryFn: async () => {
            const res = await axios.get('/admin/dashboard/stats', {
                params: { period },
            });
            return res.data;
        },
        initialData: period === initialProps.period ? initialProps : undefined,
        staleTime: 30_000,
    });

    const stats = data || initialProps;
    const kpis = stats.kpis || [];
    const kpiValues = stats.kpiValues || {};
    const trend = stats.trend || [];
    const distribution = stats.distribution || [];
    const activity = stats.activity || [];
    const logs = stats.logs || [];
    const recentRegistrations = stats.recentRegistrations || [];

    const columns = useMemo(
        () => [
            {
                accessorKey: 'nama_lengkap',
                header: 'Identitas Pendaftar',
                cell: ({ row }) => (
                    <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                            <User className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-800 truncate">
                                {row.original.nama_lengkap}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="px-1.5 py-0.5 rounded-sm bg-blue-50 text-blue-700 text-[10px] font-semibold">
                                    {row.original.reg_number}
                                </span>
                                <span className="text-[10px] text-slate-400">
                                    NISN: {row.original.nisn}
                                </span>
                            </div>
                        </div>
                    </div>
                ),
            },
            {
                accessorKey: 'jurusan',
                header: 'Jurusan & Gelombang',
                cell: ({ row }) => (
                    <div>
                        <span className="inline-block px-2 py-0.5 rounded-sm bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[10px] font-bold">
                            {row.original.jurusan}
                        </span>
                        <p className="text-[10px] text-slate-400 mt-0.5">{row.original.wave}</p>
                    </div>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => {
                    const status = row.original.status;
                    const isVerified = status === 'verified';
                    const isRejected = status === 'rejected';
                    return (
                        <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border text-[11px] font-semibold ${
                                isVerified
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : isRejected
                                      ? 'bg-red-50 text-red-700 border-red-200'
                                      : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}
                        >
                            <span
                                className={`size-1.5 rounded-full ${
                                    isVerified
                                        ? 'bg-emerald-500'
                                        : isRejected
                                          ? 'bg-red-500'
                                          : 'bg-amber-500'
                                }`}
                            />
                            {isVerified ? 'Lulus' : isRejected ? 'Ditolak' : 'Pending'}
                        </span>
                    );
                },
            },
            {
                id: 'actions',
                header: 'Aksi',
                enableSorting: false,
                meta: { align: 'right' },
                cell: ({ row }) => (
                    <Link
                        href={`/admin/registrations/${row.original.id}`}
                        className="inline-flex items-center justify-center p-1.5 rounded-sm text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                        title="Lihat Detail"
                    >
                        <Eye className="w-4 h-4" />
                    </Link>
                ),
            },
        ],
        []
    );

    const handleRefresh = async () => {
        await refetch();
        toast.info('Data dashboard diperbarui.');
    };

    return (
        <AdminLayout title="Dashboard" breadcrumbs={[{ label: 'Dashboard' }]}>
            <div className="space-y-6">
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                        <div className="size-10 rounded-sm bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 shrink-0">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold text-slate-900 leading-tight">
                                Dashboard
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Ringkasan pendaftaran, verifikasi berkas, dan aktivitas PPDB SMK Al-Mujtama'
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-white border border-slate-200 text-xs font-semibold text-slate-600 shadow-xs">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>T.A.: {appSettings?.academic_year || '2026/2027'}</span>
                        </div>
                        <button
                            type="button"
                            onClick={handleRefresh}
                            disabled={isFetching}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-emerald-600 hover:text-emerald-700 transition-all shadow-xs disabled:opacity-60"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
                            <span>{isFetching ? 'Memuat...' : 'Refresh'}</span>
                        </button>
                    </div>
                </div>

                {/* Komponen Statistik (rounded-sm, border-left lurus tidak ikut rounded) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {kpis.map((kpi, idx) => {
                        const meta = KPI_META[idx % KPI_META.length];
                        return (
                            <StatCard
                                key={kpi.id}
                                label={kpi.label}
                                value={Number(kpiValues[kpi.id] ?? 0)}
                                unit={meta.unit}
                                hint={meta.hint}
                                iconName={kpi.icon || 'bar-chart'}
                                tone={meta.tone}
                            />
                        );
                    })}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 bg-white p-5 sm:p-6 rounded-sm border border-slate-200/90 shadow-xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                            <div className="flex items-start gap-3">
                                <div className="size-9 rounded-sm bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                                    <BarChart2 className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="text-sm font-bold text-slate-900">
                                            Tren Pendaftaran Masuk
                                        </h3>
                                        <span className="px-2 py-0.5 rounded-sm bg-emerald-50 text-emerald-700 text-[10px] font-mono font-semibold">
                                            tanstack charts
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-0.5">
                                        Statistik pendaftar baru berdasarkan periode waktu
                                    </p>
                                </div>
                            </div>

                            <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-sm self-start sm:self-auto">
                                {[
                                    ['weekly', 'Mingguan'],
                                    ['monthly', 'Bulanan'],
                                    ['yearly', 'Tahunan'],
                                ].map(([val, label]) => (
                                    <button
                                        key={val}
                                        type="button"
                                        onClick={() => dispatch(setDashboardPeriod(val))}
                                        className={`px-3 py-1 text-[11px] font-semibold rounded-sm transition-all ${
                                            period === val
                                                ? 'bg-white text-slate-900 shadow-xs'
                                                : 'text-slate-500 hover:text-slate-800'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <BarTrendChart points={trend} />
                    </div>

                    <div className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-sm border border-slate-200/90 shadow-xs flex flex-col">
                        <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex items-start gap-3">
                                <div className="size-9 rounded-sm bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                                    <PieChartIcon className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="text-sm font-bold text-slate-900">
                                            Distribusi Tahapan Siswa
                                        </h3>
                                        <span className="px-2 py-0.5 rounded-sm bg-slate-100 text-slate-600 text-[10px] font-mono font-semibold">
                                            interactive
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-0.5">
                                        Komposisi status verifikasi pendaftar
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col justify-center">
                            <InteractiveDonutChart
                                segments={distribution}
                                totalApps={Number(kpiValues.kpi_total_apps ?? 0)}
                            />
                        </div>
                    </div>
                </div>

                {/* Lower Row: Recent Registrations Table + Activity & Logs */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-8">
                        <DataTable
                            title="Daftar Pendaftar Terbaru"
                            subtitle="Klik baris atau ikon mata untuk membuka rincian lengkap pendaftar"
                            unitLabel="Pendaftar"
                            data={recentRegistrations}
                            columns={columns}
                            searchPlaceholder="Cari nama, NISN, atau jurusan..."
                            initialPageSize={5}
                            emptyTitle="Belum ada pendaftar"
                            emptyDescription="Data pendaftar terbaru akan tampil di tabel ini."
                            headerRight={
                                <Link
                                    href="/admin/registrations"
                                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800"
                                >
                                    Lihat Semua →
                                </Link>
                            }
                        />
                    </div>

                    <div className="lg:col-span-4 space-y-5">
                        <div className="bg-white rounded-sm border border-slate-200/90 shadow-xs overflow-hidden">
                            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-slate-800 text-sm">Aktivitas Pendaftar</h3>
                                <Clock className="w-4 h-4 text-slate-400" />
                            </div>
                            <div className="p-4">
                                {activity.length > 0 ? (
                                    <ul className="space-y-3">
                                        {activity.slice(0, 6).map((item, idx) => (
                                            <li key={item.id || idx} className="flex items-start gap-2.5">
                                                <span className="size-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                                <div className="text-xs">
                                                    <p className="text-slate-700">
                                                        <strong className="text-slate-900">{item.actor}</strong>{' '}
                                                        {item.action}
                                                    </p>
                                                    <span className="text-[11px] text-slate-400">
                                                        {item.time}
                                                    </span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-xs text-slate-400 italic">Belum ada aktivitas.</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-sm border border-slate-200/90 shadow-xs overflow-hidden">
                            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-slate-800 text-sm">Log Sistem Terbaru</h3>
                                <ScrollText className="w-4 h-4 text-emerald-600" />
                            </div>
                            <div className="p-4">
                                {logs.length > 0 ? (
                                    <ul className="space-y-2.5 font-mono text-[11px]">
                                        {logs.map((entry, idx) => (
                                            <li key={entry.id || idx} className="flex items-start gap-2">
                                                <span className="text-emerald-600 font-semibold shrink-0">
                                                    [{entry.time}]
                                                </span>
                                                <span className="text-slate-600 break-all">
                                                    {entry.message}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-xs text-slate-400 italic">Log kosong.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
