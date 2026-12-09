import React, { useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Clock, Eye, RefreshCw, ScrollText } from 'lucide-react';
import AdminLayout from '../../Layouts/AdminLayout';
import LucideNavIcon from '../../components/LucideNavIcon';
import DataTable from '../../components/DataTable';
import { setDashboardPeriod } from '../../store/slices/adminFilterSlice';

function TrendChart({ points = [] }) {
    const max = Math.max(1, ...points.map((p) => Number(p.value) || 0));
    const width = 560;
    const height = 180;
    const padX = 28;
    const padY = 20;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const coords = points.map((p, idx) => {
        const x =
            points.length === 1
                ? padX + innerW / 2
                : padX + (idx / (points.length - 1)) * innerW;
        const y = padY + innerH - ((Number(p.value) || 0) / max) * innerH;
        return { ...p, x, y };
    });

    const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');

    return (
        <div className="w-full overflow-x-auto">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-48 overflow-visible">
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                    const y = padY + innerH * (1 - t);
                    return (
                        <line
                            key={t}
                            x1={padX}
                            x2={width - padX}
                            y1={y}
                            y2={y}
                            stroke="#e2e8f0"
                            strokeDasharray="4 4"
                        />
                    );
                })}
                {coords.length > 1 && (
                    <polyline
                        fill="none"
                        stroke="#065f46"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={polylinePoints}
                    />
                )}
                {coords.map((c, idx) => (
                    <g key={idx}>
                        <circle
                            cx={c.x}
                            cy={c.y}
                            r="5"
                            fill="#eab308"
                            stroke="#065f46"
                            strokeWidth="2"
                        />
                        <text
                            x={c.x}
                            y={c.y - 10}
                            textAnchor="middle"
                            className="fill-green-950 text-[10px] font-bold"
                        >
                            {c.value}
                        </text>
                        <text
                            x={c.x}
                            y={height - 2}
                            textAnchor="middle"
                            className="fill-slate-400 text-[10px] font-bold uppercase"
                        >
                            {c.label}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    );
}

export default function Dashboard(initialProps) {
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

    const totalDist = Math.max(
        1,
        distribution.reduce((sum, seg) => sum + (Number(seg.value) || 0), 0)
    );

    const columns = useMemo(
        () => [
            {
                accessorKey: 'reg_number',
                header: 'No. Reg',
                cell: ({ row }) => (
                    <span className="text-xs font-black text-green-950">
                        {row.original.reg_number}
                    </span>
                ),
            },
            {
                accessorKey: 'nama_lengkap',
                header: 'Pendaftar',
                cell: ({ row }) => (
                    <div>
                        <p className="text-sm font-black text-green-950 uppercase tracking-tight">
                            {row.original.nama_lengkap}
                        </p>
                        <p className="text-[10px] text-slate-400 font-bold">
                            NISN: {row.original.nisn}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'jurusan',
                header: 'Jurusan',
                cell: ({ row }) => (
                    <span className="text-xs font-semibold text-slate-700">
                        {row.original.jurusan}
                    </span>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => {
                    const status = row.original.status;
                    const cls =
                        status === 'verified'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : status === 'rejected'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200';
                    const label =
                        status === 'verified'
                            ? 'Lulus'
                            : status === 'rejected'
                              ? 'Ditolak'
                              : 'Pending';
                    return (
                        <span
                            className={`px-2.5 py-1 rounded border text-[10px] font-black uppercase tracking-widest ${cls}`}
                        >
                            {label}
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
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-green-900 hover:text-white text-slate-700 text-[10px] font-black uppercase tracking-wider transition-colors"
                    >
                        <Eye className="w-3.5 h-3.5" /> Detail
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

    const toneClasses = {
        emerald: 'bg-emerald-900 text-white shadow-emerald-900/20',
        blue: 'bg-blue-600 text-white shadow-blue-600/20',
        amber: 'bg-yellow-500 text-green-950 shadow-yellow-500/20',
        red: 'bg-red-600 text-white shadow-red-600/20',
    };

    return (
        <AdminLayout title="Ringkasan Operasional" breadcrumbs={[{ label: 'Dashboard' }]}>
            <div className="space-y-8">
                {/* Top Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                            Powered by TanStack Query &amp; TanStack Table
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleRefresh}
                        disabled={isFetching}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-black uppercase tracking-wider text-slate-700 hover:border-green-800 hover:text-green-900 transition-all shadow-sm disabled:opacity-60"
                    >
                        <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
                        {isFetching ? 'Memuat...' : 'Sinkronkan Live'}
                    </button>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                    {kpis.map((kpi) => (
                        <div
                            key={kpi.id}
                            className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div
                                    className={`size-12 rounded-lg flex items-center justify-center shadow-lg ${
                                        toneClasses[kpi.tone || 'emerald'] || toneClasses.emerald
                                    }`}
                                >
                                    <LucideNavIcon name={kpi.icon || 'bar-chart'} className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-black text-emerald-500 uppercase">
                                    Live
                                </span>
                            </div>
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
                                {kpi.label}
                            </h3>
                            <p className="text-3xl font-black text-green-950">
                                {Number(kpiValues[kpi.id] ?? 0).toLocaleString('id-ID')}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Charts */}
                    <div className="lg:col-span-8 space-y-6">
                        <div className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                                <div>
                                    <h3 className="text-lg font-black text-green-950 uppercase tracking-wide">
                                        Tren Pendaftaran
                                    </h3>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
                                        Statistik pendaftar baru
                                    </p>
                                </div>
                                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                                    {[
                                        ['weekly', 'Mingguan'],
                                        ['monthly', 'Bulanan'],
                                        ['yearly', 'Tahunan'],
                                    ].map(([val, label]) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => dispatch(setDashboardPeriod(val))}
                                            className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md transition-all ${
                                                period === val
                                                    ? 'bg-white text-green-900 shadow-sm'
                                                    : 'text-slate-500 hover:text-slate-700'
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="pt-4">
                                <TrendChart points={trend} />
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
                            <h3 className="text-lg font-black text-green-950 mb-8 uppercase tracking-wide">
                                Distribusi Tahapan Siswa
                            </h3>
                            {distribution.length > 0 ? (
                                <div className="space-y-4">
                                    {distribution.map((seg) => {
                                        const pct = Math.round((seg.value / totalDist) * 100);
                                        return (
                                            <div key={seg.label} className="space-y-1.5">
                                                <div className="flex justify-between text-xs font-bold">
                                                    <span className="text-slate-700">{seg.label}</span>
                                                    <span className="text-slate-500">
                                                        {seg.value} ({pct}%)
                                                    </span>
                                                </div>
                                                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${seg.color}`}
                                                        style={{ width: `${pct}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 italic">
                                    Belum ada data pendaftaran untuk distribusi status.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Feeds */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                                <h3 className="font-black text-green-950 uppercase text-xs tracking-widest">
                                    Aktivitas Pendaftar
                                </h3>
                                <Clock className="w-4 h-4 text-slate-400" />
                            </div>
                            <div className="p-6">
                                {activity.length > 0 ? (
                                    <ul className="space-y-4">
                                        {activity.map((item, idx) => (
                                            <li key={item.id || idx} className="flex items-start gap-3">
                                                <span className="size-2 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                                                <div className="text-xs">
                                                    <p className="text-slate-700">
                                                        <strong className="text-green-950">{item.actor}</strong>{' '}
                                                        {item.action}
                                                    </p>
                                                    <span className="text-[10px] text-slate-400 font-semibold">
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

                        <div className="bg-emerald-950 rounded-lg border border-emerald-900 shadow-sm overflow-hidden text-white">
                            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
                                <h3 className="font-black text-yellow-500 uppercase text-xs tracking-widest">
                                    Sistem Log
                                </h3>
                                <ScrollText className="w-4 h-4 text-emerald-500" />
                            </div>
                            <div className="p-6">
                                {logs.length > 0 ? (
                                    <ul className="space-y-3 font-mono text-xs">
                                        {logs.map((entry, idx) => (
                                            <li key={entry.id || idx} className="flex items-start gap-2">
                                                <span className="text-emerald-400 shrink-0">
                                                    [{entry.time}]
                                                </span>
                                                <span className="text-emerald-100/80 break-all">
                                                    {entry.message}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-xs text-emerald-200/50 italic">Log kosong.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Registrations TanStack DataTable */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-base font-black text-green-950 uppercase tracking-wide">
                            Pendaftar Terbaru
                        </h3>
                        <Link
                            href="/admin/registrations"
                            className="text-xs font-black text-emerald-700 hover:text-emerald-900 uppercase tracking-wider"
                        >
                            Lihat Semua →
                        </Link>
                    </div>
                    <DataTable
                        data={recentRegistrations}
                        columns={columns}
                        searchPlaceholder="Cari pendaftar terbaru..."
                        initialPageSize={5}
                        emptyTitle="Belum ada pendaftar"
                        emptyDescription="Data pendaftar terbaru akan tampil di tabel ini."
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
