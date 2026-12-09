import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FileText } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import LucideNavIcon from '../../../components/LucideNavIcon';
import DataTable from '../../../components/DataTable';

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
                    <span className="text-xs font-black text-green-950">
                        {row.original.reg_number}
                    </span>
                ),
            },
            {
                accessorKey: 'nama_lengkap',
                header: 'Nama Lengkap',
                cell: ({ row }) => (
                    <div>
                        <p className="text-sm font-black text-green-950 uppercase">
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
                            className={`px-2.5 py-1 rounded border text-[10px] font-black uppercase tracking-widest ${cls}`}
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
            <div className="space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                            Analitik &amp; Laporan PPDB
                        </h2>
                        <p className="text-sm text-slate-500 mt-1 max-w-xl">
                            Pantau statistik pendaftaran secara real-time dan ekspor data laporan untuk kebutuhan arsip atau pengolahan data lanjut.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-end gap-3">
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                Dari Tanggal
                            </label>
                            <input
                                type="date"
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                                className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:ring-green-900 focus:border-green-900 bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                Sampai Tanggal
                            </label>
                            <input
                                type="date"
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                                className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:ring-green-900 focus:border-green-900 bg-white"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={handleApplyFilter}
                            disabled={isFetching}
                            className="px-6 py-2 rounded-lg bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 h-[38px] disabled:opacity-60"
                        >
                            {isFetching ? 'MEMUAT...' : 'FILTER'}
                        </button>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    <a
                        href="/admin/registrations/export-pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                        <FileText className="w-4 h-4 text-emerald-700" />
                        Ekspor PDF Pendaftar
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {kpis.map((kpi) => (
                        <div
                            key={kpi.id}
                            className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                    {kpi.label}
                                </span>
                                <LucideNavIcon
                                    name={kpi.icon || 'bar-chart'}
                                    className="w-5 h-5 text-emerald-700"
                                />
                            </div>
                            <p className="text-3xl font-black text-green-950">
                                {Number(kpiValues[kpi.id] ?? 0).toLocaleString('id-ID')}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
                        <h3 className="text-sm font-black text-green-950 uppercase tracking-widest mb-6">
                            Volume Pengajuan (Periode Dipilih)
                        </h3>
                        <div className="flex items-end gap-3 h-44 pt-4 overflow-x-auto">
                            {trend.map((pt, i) => {
                                const hPct = Math.max(8, Math.round(((pt.value || 0) / maxTrend) * 100));
                                return (
                                    <div key={i} className="flex-1 min-w-[36px] flex flex-col items-center gap-2 h-full justify-end">
                                        <span className="text-[10px] font-black text-green-900">
                                            {pt.value}
                                        </span>
                                        <div
                                            className="w-full max-w-[36px] bg-emerald-700 rounded-t-md transition-all"
                                            style={{ height: `${hPct}%` }}
                                        />
                                        <span className="text-[10px] font-bold text-slate-400 truncate max-w-full">
                                            {pt.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
                        <h3 className="text-sm font-black text-green-950 uppercase tracking-widest mb-6">
                            Proporsi Status Pendaftar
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
                                Tidak ada data pada rentang tanggal ini.
                            </p>
                        )}
                    </div>
                </div>

                <DataTable
                    data={rows}
                    columns={columns}
                    searchPlaceholder="Cari data laporan pendaftar..."
                    emptyTitle="Belum ada data pada periode ini"
                    emptyDescription="Ubah filter tanggal untuk melihat data lain."
                />
            </div>
        </AdminLayout>
    );
}
