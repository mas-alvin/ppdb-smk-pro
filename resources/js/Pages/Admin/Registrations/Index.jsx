import React, { useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckSquare, Eye, FileText } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import DataTable from '../../../components/DataTable';
import {
    setRegistrationsSearch,
    setRegistrationsStatus,
} from '../../../store/slices/adminFilterSlice';

export default function Index({ registrations = [] }) {
    const dispatch = useDispatch();
    const search = useSelector((state) => state.adminFilter.registrationsSearch);
    const statusFilter = useSelector((state) => state.adminFilter.registrationsStatus);

    const filteredData = useMemo(() => {
        if (statusFilter === 'all') return registrations;
        return registrations.filter((r) => r.status === statusFilter);
    }, [registrations, statusFilter]);

    const columns = useMemo(
        () => [
            {
                accessorKey: 'nama_lengkap',
                header: 'Pendaftar',
                cell: ({ row }) => (
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-sm bg-green-900 flex items-center justify-center text-white font-black text-xs shadow-lg shadow-green-900/20 shrink-0">
                            {row.original.nama_lengkap?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <div>
                            <p className="text-sm font-black text-green-950 uppercase tracking-tight">
                                {row.original.nama_lengkap}
                            </p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                                {row.original.created_at_formatted}
                            </p>
                        </div>
                    </div>
                ),
            },
            {
                accessorKey: 'nisn',
                header: 'NISN / NIK',
                cell: ({ row }) => (
                    <div>
                        <p className="text-xs font-bold text-slate-700">
                            NISN: {row.original.nisn}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                            NIK: {row.original.nik}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'asal_sekolah',
                header: 'Asal Sekolah',
                cell: ({ row }) => (
                    <div>
                        <p className="text-xs font-bold text-slate-700 uppercase tracking-tight">
                            {row.original.asal_sekolah}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{row.original.jurusan}</p>
                    </div>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => {
                    const status = row.original.status;
                    const cls =
                        status === 'verified'
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            : status === 'rejected'
                              ? 'bg-red-50 text-red-600 border-red-100'
                              : 'bg-amber-50 text-amber-600 border-amber-100';
                    const label =
                        status === 'verified'
                            ? 'Lulus'
                            : status === 'rejected'
                              ? 'Ditolak'
                              : 'Pending';
                    return (
                        <span
                            className={`px-2.5 py-1 rounded-sm border text-[10px] font-black uppercase tracking-widest ${cls}`}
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
                    <div className="flex items-center justify-end gap-2">
                        <Link
                            href={`/admin/registrations/${row.original.id}`}
                            className="p-2 text-slate-400 hover:text-green-900 hover:bg-green-50 rounded-sm transition-all"
                            title="Detail & Verifikasi"
                        >
                            <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                            href={`/admin/registrations/${row.original.id}`}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-sm transition-all"
                            title="Verifikasi"
                        >
                            <CheckSquare className="w-4 h-4" />
                        </Link>
                    </div>
                ),
            },
        ],
        []
    );

    return (
        <AdminLayout title="Manajemen Pendaftaran" breadcrumbs={[{ label: 'Pendaftaran' }]}>
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-sm border border-slate-100 shadow-sm">
                    <div>
                        <h2 className="text-xl font-black text-green-950 uppercase tracking-tight">
                            Daftar Calon Siswa
                        </h2>
                        <p className="text-xs text-slate-500 mt-1 font-medium">
                            Total {registrations.length} pendaftar masuk ke dalam sistem.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <a
                            href="/admin/registrations/export-pdf"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-sm font-bold text-xs hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
                        >
                            <FileText className="w-4 h-4" />
                            EKSPOR PDF
                        </a>
                    </div>
                </div>

                <DataTable
                    data={filteredData}
                    columns={columns}
                    searchPlaceholder="Cari nama, NISN, NIK, atau sekolah..."
                    controlledGlobalFilter={search}
                    onGlobalFilterChange={(val) => dispatch(setRegistrationsSearch(val))}
                    emptyTitle="Belum ada pendaftar"
                    emptyDescription="Belum ada data calon siswa yang sesuai dengan filter."
                    toolbarExtra={
                        <select
                            value={statusFilter}
                            onChange={(e) => dispatch(setRegistrationsStatus(e.target.value))}
                            className="px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-green-800"
                        >
                            <option value="all">Semua Status</option>
                            <option value="pending">Pending</option>
                            <option value="verified">Lulus / Verified</option>
                            <option value="rejected">Ditolak</option>
                        </select>
                    }
                />
            </div>
        </AdminLayout>
    );
}
