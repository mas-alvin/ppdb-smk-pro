import React, { useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckSquare, ClipboardList, Eye, FileText, User } from 'lucide-react';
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
                header: 'Identitas Siswa',
                cell: ({ row }) => (
                    <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                            <User className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-900">{row.original.nama_lengkap}</p>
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
                accessorKey: 'asal_sekolah',
                header: 'Asal Sekolah',
                cell: ({ row }) => (
                    <span className="text-xs font-medium text-slate-700">
                        {row.original.asal_sekolah}
                    </span>
                ),
            },
            {
                accessorKey: 'created_at_formatted',
                header: 'Tanggal Daftar',
                cell: ({ row }) => (
                    <span className="px-2 py-0.5 rounded-sm bg-slate-100 text-slate-600 text-[11px] font-medium">
                        {row.original.created_at_formatted}
                    </span>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status Pendaftar',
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
                    <div className="flex items-center justify-end gap-1">
                        <Link
                            href={`/admin/registrations/${row.original.id}`}
                            className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-sm transition-colors"
                            title="Lihat Detail"
                        >
                            <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                            href={`/admin/registrations/${row.original.id}`}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-sm transition-colors"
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
        <AdminLayout
            title="Data Pendaftar Siswa"
            subtitle="Kelola data calon peserta didik baru dan pantau status verifikasi pendaftaran"
            headerIcon={ClipboardList}
            breadcrumbs={[{ label: 'Pendaftaran' }]}
        >
            <DataTable
                title="Daftar Calon Siswa"
                subtitle="Klik ikon mata pada baris untuk membuka rincian biodata & berkas pendaftar"
                unitLabel="Siswa"
                data={filteredData}
                columns={columns}
                searchPlaceholder="Cari nama siswa, NISN, atau asal sekolah..."
                controlledGlobalFilter={search}
                onGlobalFilterChange={(val) => dispatch(setRegistrationsSearch(val))}
                emptyTitle="Belum ada pendaftar"
                emptyDescription="Belum ada data calon siswa yang sesuai dengan filter."
                headerRight={
                    <a
                        href="/admin/registrations/export-pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-sm font-semibold text-xs transition-colors"
                    >
                        <FileText className="w-3.5 h-3.5" />
                        Ekspor PDF
                    </a>
                }
                toolbarExtra={
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-slate-200 bg-white text-xs">
                        <span className="text-slate-400 font-medium">Status:</span>
                        <select
                            value={statusFilter}
                            onChange={(e) => dispatch(setRegistrationsStatus(e.target.value))}
                            className="font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                        >
                            <option value="all">Semua Status</option>
                            <option value="pending">Pending</option>
                            <option value="verified">Lulus</option>
                            <option value="rejected">Ditolak</option>
                        </select>
                    </div>
                }
            />
        </AdminLayout>
    );
}
