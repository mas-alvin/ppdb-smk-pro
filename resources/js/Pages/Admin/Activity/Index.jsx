import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Activity } from 'lucide-react';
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
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {row.original.time}
                    </span>
                ),
            },
            {
                accessorKey: 'activity',
                header: 'Aktivitas',
                cell: ({ row }) => (
                    <span className="text-xs font-bold text-slate-800">{row.original.activity}</span>
                ),
            },
            {
                accessorKey: 'actor',
                header: 'Pelaku',
                cell: ({ row }) => (
                    <span className="text-xs font-semibold text-slate-700">
                        {row.original.actor}
                    </span>
                ),
            },
            {
                accessorKey: 'meta',
                header: 'Meta',
                cell: ({ row }) => (
                    <span
                        className={`px-2 py-0.5 rounded-sm border text-[10px] font-bold uppercase ${
                            row.original.level === 'warning'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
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
        <AdminLayout
            title="Riwayat Sistem"
            subtitle="Pantau catatan log aktivitas administrator, sistem, dan verifikasi data PPDB"
            headerIcon={Activity}
            breadcrumbs={[{ label: 'Riwayat' }]}
        >
            <DataTable
                title="Audit & Riwayat Aktivitas"
                subtitle="Pantau jejak audit dan rekaman aktivitas sistem PPDB"
                unitLabel="Log"
                data={filtered}
                columns={columns}
                searchPlaceholder="Cari aktivitas atau pelaku..."
                controlledGlobalFilter={search}
                onGlobalFilterChange={(val) => dispatch(setActivitySearch(val))}
                emptyTitle="Log kosong"
                emptyDescription="Belum ada rekaman aktivitas sistem."
                toolbarExtra={
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-slate-200 bg-white text-xs">
                        <span className="text-slate-400 font-medium">Level:</span>
                        <select
                            value={levelFilter}
                            onChange={(e) => dispatch(setActivityLevel(e.target.value))}
                            className="font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                        >
                            <option value="all">Semua Level</option>
                            <option value="info">Info</option>
                            <option value="warning">Peringatan</option>
                        </select>
                    </div>
                }
            />
        </AdminLayout>
    );
}
