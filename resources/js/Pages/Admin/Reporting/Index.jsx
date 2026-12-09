import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FileText } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import StatCard from '../../../components/StatCard';
import DataTable from '../../../components/DataTable';

const KPI_META = [
    { tone: 'blue', unit: 'Siswa' },
    { tone: 'purple', unit: 'Berkas' },
    { tone: 'emerald', unit: 'Berkas' },
    { tone: 'amber', unit: 'Berkas' },
];

export default function Index(initialProps) {
    const [from, setFrom] = useState(initialProps.from);
    const [to, setTo] = useState(initialProps.to);
    const [appliedRange, setAppliedRange] = useState({
        from: initialProps.from,
        to: initialProps.to,
    });

    const { data, isFetching } = useQuery({
        queryKey: ['admin-reporting', appliedRange.from, appliedRange.to],
        queryFn: async () => {
            const res = await axios.get('/admin/reporting/data', {
                params: appliedRange,
            });
            return res.data;
        },
        initialData:
            appliedRange.from === initialProps.from && appliedRange.to === initialProps.to
                ? initialProps
                : undefined,
    });

    const report = data || initialProps;
    const kpis = report.kpis || [];
    const kpiValues = report.kpiValues || {};
    const trend = report.trend || [];
    const distribution = report.distribution || [];
    const rows = report.rows || [];

    const maxTrend = Math.max(1, ...trend.map((p) => Number(p.value) || 0));
    const totalDist = Math.max(
        1,
        distribution.reduce((sum, s) => sum + (Number(s.value) || 0), 0)
    );

    const handleApplyFilter = () => {
        setAppliedRange({ from, to });
        toast.info(`Menampilkan laporan periode ${from} s.d. ${to}`);
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'reg_number',
                header: 'No. Reg',
                cell: ({ row }) => (
                    <span className="text-xs font-bold text-slate-800">{row.original.reg_number}</span>
                ),
            },
            {
                accessorKey: 'nama_lengkap',
                header: 'Nama Lengkap',
                cell: ({ row }) => (
                    <div>
                        <p className="text-xs font-bold text-slate-900">{row.original.nama_lengkap}</p>
                        <p className="text-[10px] text-slate-400">NISN: {row.original.nisn}</p>
                    </div>
                ),
            },
            {
                accessorKey: 'jurusan',
                header: 'Jurusan',
                cell: ({ row }) => (
                    <span className="px-2 py-0.5 rounded-sm bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        {row.original.jurusan}
                    </span>
                ),
            },
            {
                accessorKey: 'wave',
                header: 'Gelombang',
                cell: ({ row }) => (
                    <span className="text-xs text-slate-500">{row.original.wave}</span>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => {
                    const s = row.original.status;
                    const cls =
                        s === 'verified'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : s === 'rejected'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200';
                    return (
                        <span
                            className={`px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase ${cls}`}
                        >
                            {s}
                        </span>
                    );
                },
            },
            {
                accessorKey: 'created_at_formatted',
                header: 'Tanggal Daftar',
                cell: ({ row }) => (
                    <span className="text-xs text-slate-500">{row.original.created_at_formatted}</span>
                ),
            },
        ],
        []
    );

    return (
        <AdminLayout title="Analitik & Laporan" breadcrumbs={[{ label: 'Analitik' }]}>
            <div className="space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-extrabold text-slate-900">
                            Analitik &amp; Laporan PPDB
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5 max-w-xl">
                            Pantau statistik pendaftaran dan ekspor laporan berdasarkan rentang tanggal.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-end gap-2.5">
                        <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                Dari Tanggal
                            </label>
                            <input
                                type="date"
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                                className="text-xs border border-slate-200 rounded-sm px-3 py-1.5 focus:border-emerald-600 bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                Sampai Tanggal
                            </label>
                            <input
                                type="date"
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                                className="text-xs border border-slate-200 rounded-sm px-3 py-1.5 focus:border-emerald-600 bg-white"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={handleApplyFilter}
                            disabled={isFetching}
                            className="px-4 py-1.5 rounded-sm bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors h-[30px] disabled:opacity-60"
                        >
                            {isFetching ? 'Memuat...' : 'Filter'}
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {kpis.map((kpi, idx) => {
                        const meta = KPI_META[idx % KPI_META.length];
                        return (
                            <StatCard
                                key={kpi.id}
                                label={kpi.label}
                                value={Number(kpiValues[kpi.id] ?? 0)}
                                unit={meta.unit}
                                iconName={kpi.icon || 'bar-chart'}
                                tone={meta.tone}
                            />
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-white p-5 rounded-sm border border-slate-200/90 shadow-xs">
                        <h3 className="text-sm font-bold text-slate-900 mb-5">
                            Volume Pengajuan (Periode Dipilih)
                        </h3>
                        <div className="flex items-end gap-3 h-44 pt-4 overflow-x-auto">
                            {trend.map((pt, i) => {
                                const hPct = Math.max(8, Math.round(((pt.value || 0) / maxTrend) * 100));
                                return (
                                    <div
                                        key={i}
                                        className="flex-1 min-w-[36px] flex flex-col items-center gap-2 h-full justify-end"
                                    >
                                        <span className="text-[10px] font-bold text-slate-700">
                                            {pt.value}
                                        </span>
                                        <div
                                            className="w-full max-w-[36px] bg-emerald-600 rounded-t-sm transition-all"
                                            style={{ height: `${hPct}%` }}
                                        />
                                        <span className="text-[10px] font-medium text-slate-400 truncate max-w-full">
                                            {pt.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-sm border border-slate-200/90 shadow-xs">
                        <h3 className="text-sm font-bold text-slate-900 mb-5">
                            Proporsi Status Pendaftar
                        </h3>
                        {distribution.length > 0 ? (
                            <div className="space-y-4">
                                {distribution.map((seg) => {
                                    const pct = Math.round((seg.value / totalDist) * 100);
                                    return (
                                        <div key={seg.label} className="space-y-1.5">
                                            <div className="flex justify-between text-xs font-semibold">
                                                <span className="text-slate-700">{seg.label}</span>
                                                <span className="text-slate-500">
                                                    {seg.value} ({pct}%)
                                                </span>
                                            </div>
                                            <div className="w-full h-2.5 bg-slate-100 rounded-sm overflow-hidden">
                                                <div
                                                    className={`h-full rounded-sm ${seg.color}`}
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-xs text-slate-400 italic">
                                Tidak ada data pada rentang tanggal ini.
                            </p>
                        )}
                    </div>
                </div>

                <DataTable
                    title="Laporan Data Pendaftar"
                    subtitle="Ringkasan pendaftar pada periode tanggal yang dipilih"
                    unitLabel="Data"
                    data={rows}
                    columns={columns}
                    searchPlaceholder="Cari data laporan pendaftar..."
                    emptyTitle="Belum ada data pada periode ini"
                    emptyDescription="Ubah filter tanggal untuk melihat data lain."
                    headerRight={
                        <a
                            href="/admin/registrations/export-pdf"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors"
                        >
                            <FileText className="w-3.5 h-3.5" />
                            Ekspor PDF
                        </a>
                    }
                />
            </div>
        </AdminLayout>
    );
}
