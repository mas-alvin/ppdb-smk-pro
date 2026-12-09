import React, { useMemo } from 'react';
import { Link, router } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { Check, ExternalLink, FileCheck2, FileText, X } from 'lucide-react';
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
                        <p className="text-xs font-bold text-slate-900">{row.original.applicant_name}</p>
                        {row.original.registration_id && (
                            <Link
                                href={`/admin/registrations/${row.original.registration_id}`}
                                className="text-[11px] font-semibold text-emerald-700 hover:underline"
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
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        <FileText className="w-3 h-3 text-slate-400" />
                        {row.original.document_label}
                    </span>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => {
                    const s = row.original.status;
                    const isVerified = s === 'verified';
                    const isRejected = s === 'rejected';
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
                            {isVerified ? 'Terverifikasi' : isRejected ? 'Ditolak' : 'Menunggu'}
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
                    <div className="flex items-center justify-end gap-1">
                        <a
                            href={row.original.file_url}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-sm transition-colors"
                            title="Preview Dokumen"
                        >
                            <ExternalLink className="w-4 h-4" />
                        </a>
                        {row.original.status === 'pending' && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => handleDocStatus(row.original.id, 'verified')}
                                    className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-sm transition-colors"
                                    title="Terima"
                                >
                                    <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDocStatus(row.original.id, 'rejected')}
                                    className="p-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-sm transition-colors"
                                    title="Tolak"
                                >
                                    <X className="w-3.5 h-3.5" />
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
        <AdminLayout
            title="Verifikasi Berkas"
            subtitle="Periksa, setujui, atau tolak keabsahan dokumen persyaratan calon peserta didik"
            headerIcon={FileCheck2}
            breadcrumbs={[{ label: 'Verifikasi' }]}
        >
            <DataTable
                title="Verifikasi Berkas Calon Siswa"
                subtitle="Periksa dan validasi keabsahan dokumen persyaratan yang diunggah pendaftar"
                unitLabel="Berkas"
                data={filtered}
                columns={columns}
                searchPlaceholder="Cari pemohon atau jenis dokumen..."
                controlledGlobalFilter={search}
                onGlobalFilterChange={(val) => dispatch(setDocumentsSearch(val))}
                emptyTitle="Antrian dokumen kosong"
                emptyDescription="Belum ada unggahan yang memerlukan tindakan."
                toolbarExtra={
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-slate-200 bg-white text-xs">
                        <span className="text-slate-400 font-medium">Status:</span>
                        <select
                            value={statusFilter}
                            onChange={(e) => dispatch(setDocumentsStatus(e.target.value))}
                            className="font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                        >
                            <option value="all">Semua Status</option>
                            <option value="pending">Menunggu</option>
                            <option value="verified">Terverifikasi</option>
                            <option value="rejected">Ditolak</option>
                        </select>
                    </div>
                }
            />
        </AdminLayout>
    );
}
