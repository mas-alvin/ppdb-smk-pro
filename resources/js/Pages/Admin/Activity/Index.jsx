import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AdminLayout from '../../../Layouts/AdminLayout';
import DataTable from '../../../components/DataTable';
import {
    setActivityLevel,
    setActivitySearch,
} from '../../../store/slices/adminFilterSlice';

export default function Index({ activities = [] }) {
    const dispatch = useDispatch();
    const search = useSelector((state) => state.adminFilter.activitySearch);
    const levelFilter = useSelector((state) => state.adminFilter.activityLevel);

    const filtered = useMemo(() => {
        if (levelFilter === 'all') return activities;
        return activities.filter((a) => a.level === levelFilter);
    }, [activities, levelFilter]);

    const columns = useMemo(
        () => [
            {
                accessorKey: 'time',
                header: 'Waktu',
                cell: ({ row }) => (
                    <span className="text-xs font-bold text-slate-500 tabular-nums">
                        {row.original.time}
                    </span>
                ),
            },
            {
                accessorKey: 'activity',
                header: 'Aktivitas',
                cell: ({ row }) => (
                    <span className="text-sm font-bold text-green-950">{row.original.activity}</span>
                ),
            },
            {
                accessorKey: 'actor',
                header: 'Pelaku',
                cell: ({ row }) => (
                    <span className="text-xs font-bold text-slate-700 uppercase">
                        {row.original.actor}
                    </span>
                ),
            },
            {
                accessorKey: 'meta',
                header: 'Meta',
                cell: ({ row }) => (
                    <span
                        className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider ${
                            row.original.level === 'warning'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-slate-100 text-slate-600'
                        }`}
                    >
                        {row.original.meta}
                    </span>
                ),
            },
        ],
        []
    );

    return (
        <AdminLayout title="Riwayat Sistem" breadcrumbs={[{ label: 'Riwayat' }]}>
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                        Audit &amp; Riwayat Aktivitas
                    </h2>
                    <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                        Pantau jejak audit dan rekaman aktivitas sistem untuk memastikan transparansi dan keamanan operasional PPDB.
                    </p>
                </div>

                <DataTable
                    data={filtered}
                    columns={columns}
                    searchPlaceholder="Cari aktivitas atau pelaku..."
                    controlledGlobalFilter={search}
                    onGlobalFilterChange={(val) => dispatch(setActivitySearch(val))}
                    emptyTitle="Log kosong"
                    emptyDescription="Belum ada rekaman aktivitas sistem."
                    toolbarExtra={
                        <select
                            value={levelFilter}
                            onChange={(e) => dispatch(setActivityLevel(e.target.value))}
                            className="px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-green-800"
                        >
                            <option value="all">Semua Level</option>
                            <option value="info">Info</option>
                            <option value="warning">Peringatan</option>
                        </select>
                    }
                />
            </div>
        </AdminLayout>
    );
}
