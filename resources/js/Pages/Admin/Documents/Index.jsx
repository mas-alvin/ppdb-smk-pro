import React, { useMemo } from 'react';
import { Link, router } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { Check, ExternalLink, X } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import DataTable from '../../../components/DataTable';
import {
    setDocumentsSearch,
    setDocumentsStatus,
} from '../../../store/slices/adminFilterSlice';

export default function Index({ documents = [] }) {
    const dispatch = useDispatch();
    const search = useSelector((state) => state.adminFilter.documentsSearch);
    const statusFilter = useSelector((state) => state.adminFilter.documentsStatus);

    const filtered = useMemo(() => {
        if (statusFilter === 'all') return documents;
        return documents.filter((d) => d.status === statusFilter);
    }, [documents, statusFilter]);

    const handleDocStatus = (docId, status) => {
        router.patch(`/admin/documents/${docId}/status`, { status }, { preserveScroll: true });
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'applicant_name',
                header: 'Pemohon',
                cell: ({ row }) => (
                    <div>
                        <p className="text-sm font-black text-green-950 uppercase tracking-tight">
                            {row.original.applicant_name}
                        </p>
                        {row.original.registration_id && (
                            <Link
                                href={`/admin/registrations/${row.original.registration_id}`}
                                className="text-[10px] font-bold text-emerald-700 hover:underline"
                            >
                                Lihat Pendaftaran →
                            </Link>
                        )}
                    </div>
                ),
            },
            {
                accessorKey: 'document_label',
                header: 'Jenis Dokumen',
                cell: ({ row }) => (
                    <span className="text-xs font-bold text-slate-700">
                        {row.original.document_label}
                    </span>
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
                    const label =
                        s === 'verified' ? 'Terverifikasi' : s === 'rejected' ? 'Ditolak' : 'Menunggu';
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
                accessorKey: 'created_at_formatted',
                header: 'Diunggah',
                cell: ({ row }) => (
                    <span className="text-xs text-slate-500">{row.original.created_at_formatted}</span>
                ),
            },
            {
                id: 'actions',
                header: 'Aksi',
                enableSorting: false,
                meta: { align: 'right' },
                cell: ({ row }) => (
                    <div className="flex items-center justify-end gap-2">
                        <a
                            href={row.original.file_url}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                            title="Preview Dokumen"
                        >
                            <ExternalLink className="w-4 h-4" />
                        </a>
                        {row.original.status === 'pending' && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => handleDocStatus(row.original.id, 'verified')}
                                    className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
                                    title="Terima"
                                >
                                    <Check className="w-4 h-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDocStatus(row.original.id, 'rejected')}
                                    className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                                    title="Tolak"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </>
                        )}
                    </div>
                ),
            },
        ],
        []
    );

    return (
        <AdminLayout title="Verifikasi Berkas" breadcrumbs={[{ label: 'Verifikasi' }]}>
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                        Verifikasi Berkas Calon Siswa
                    </h2>
                    <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                        Periksa dan validasi keabsahan dokumen persyaratan (Ijazah, KK, Akta, dll) yang telah diunggah oleh pendaftar.
                    </p>
                </div>

                <DataTable
                    data={filtered}
                    columns={columns}
                    searchPlaceholder="Cari pemohon atau jenis dokumen..."
                    controlledGlobalFilter={search}
                    onGlobalFilterChange={(val) => dispatch(setDocumentsSearch(val))}
                    emptyTitle="Antrian dokumen kosong"
                    emptyDescription="Belum ada unggahan yang memerlukan tindakan."
                    toolbarExtra={
                        <select
                            value={statusFilter}
                            onChange={(e) => dispatch(setDocumentsStatus(e.target.value))}
                            className="px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-green-800"
                        >
                            <option value="all">Semua Status</option>
                            <option value="pending">Menunggu</option>
                            <option value="verified">Terverifikasi</option>
                            <option value="rejected">Ditolak</option>
                        </select>
                    }
                />
            </div>
        </AdminLayout>
    );
}
