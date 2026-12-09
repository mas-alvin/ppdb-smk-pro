import React, { useMemo, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import {
    AlertTriangle,
    Calendar,
    Edit3,
    FileText,
    Info,
    Megaphone,
    Plus,
    Trash2,
    X,
} from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import DataTable from '../../../components/DataTable';
import ConfirmModal from '../../../components/ConfirmModal';
import { FormInput, FormSelect, FormTextarea } from '../../../components/FormFields';

export default function Index({ announcements = [] }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const { data, setData, post, processing, errors, clearErrors } = useForm({
        title: '',
        type: 'info',
        content: '',
        document: null,
        _method: 'POST',
    });

    const openCreate = () => {
        clearErrors();
        setIsEdit(false);
        setEditingId(null);
        setData({ title: '', type: 'info', content: '', document: null, _method: 'POST' });
        setModalOpen(true);
    };

    const openEdit = (item) => {
        clearErrors();
        setIsEdit(true);
        setEditingId(item.id);
        setData({
            title: item.title || '',
            type: item.type || 'info',
            content: item.content || '',
            document: null,
            _method: 'PUT',
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = isEdit && editingId ? `/admin/content/${editingId}` : '/admin/content';
        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => setModalOpen(false),
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        });
    };

    const handleToggle = (id) => {
        router.patch(`/admin/content/${id}/toggle`, {}, { preserveScroll: true });
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/admin/content/${deleteTarget.id}`, {
            preserveScroll: true,
            onFinish: () => setDeleteTarget(null),
        });
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'title',
                header: 'Judul & Konten',
                cell: ({ row }) => {
                    const a = row.original;
                    return (
                        <div className="flex items-start gap-3">
                            <div
                                className={`size-8 rounded-sm flex items-center justify-center shrink-0 ${
                                    a.type === 'info'
                                        ? 'bg-blue-50 text-blue-600'
                                        : a.type === 'warning'
                                          ? 'bg-amber-50 text-amber-600'
                                          : 'bg-red-50 text-red-600'
                                }`}
                            >
                                {a.type === 'danger' ? (
                                    <AlertTriangle className="w-4 h-4" />
                                ) : a.type === 'warning' ? (
                                    <Info className="w-4 h-4" />
                                ) : (
                                    <Megaphone className="w-4 h-4" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-900">{a.title}</p>
                                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                    {a.content}
                                </p>
                                <div className="flex items-center gap-3 mt-1">
                                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                                        <Calendar className="w-3 h-3" /> {a.created_at_formatted}
                                    </span>
                                    {a.document_url && (
                                        <a
                                            href={a.document_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-sm"
                                        >
                                            <FileText className="w-3 h-3" /> PDF
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                },
            },
            {
                accessorKey: 'type',
                header: 'Tipe',
                cell: ({ row }) => {
                    const t = row.original.type;
                    const cls =
                        t === 'info'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : t === 'warning'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-red-50 text-red-700 border-red-200';
                    return (
                        <span
                            className={`text-[10px] px-2 py-0.5 rounded-sm border font-bold uppercase ${cls}`}
                        >
                            {t}
                        </span>
                    );
                },
            },
            {
                accessorKey: 'is_active',
                header: 'Status',
                cell: ({ row }) => (
                    <button
                        type="button"
                        onClick={() => handleToggle(row.original.id)}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-sm transition-all uppercase border ${
                            row.original.is_active
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-slate-50 text-slate-400 border-slate-200'
                        }`}
                    >
                        {row.original.is_active ? 'Tampil' : 'Disembunyikan'}
                    </button>
                ),
            },
            {
                id: 'actions',
                header: 'Aksi',
                enableSorting: false,
                meta: { align: 'right' },
                cell: ({ row }) => (
                    <div className="flex items-center justify-end gap-1">
                        <button
                            type="button"
                            onClick={() => openEdit(row.original)}
                            className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-sm transition-colors"
                            title="Ubah"
                        >
                            <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setDeleteTarget(row.original)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-sm transition-colors"
                            title="Hapus"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                ),
            },
        ],
        []
    );

    return (
        <AdminLayout
            title="Informasi & Pengumuman"
            subtitle="Kelola berita, informasi resmi, dan lampiran dokumen pengumuman PPDB"
            headerIcon={Megaphone}
            breadcrumbs={[{ label: 'Informasi' }]}
        >
            <DataTable
                title="Manajemen Informasi & Pengumuman"
                subtitle="Kelola konten berita dan pengumuman resmi yang tampil di portal siswa"
                unitLabel="Pengumuman"
                data={announcements}
                columns={columns}
                searchPlaceholder="Cari judul atau isi pengumuman..."
                emptyTitle="Belum ada pengumuman"
                emptyDescription="Buat pengumuman baru agar tampil di portal siswa."
                headerRight={
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-sm transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" /> Buat Pengumuman
                    </button>
                }
            />

            {modalOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="bg-white rounded-sm shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                                {isEdit ? 'Ubah Pengumuman' : 'Buat Pengumuman Baru'}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <FormInput
                                label="Judul Pengumuman"
                                name="title"
                                placeholder="Judul informasi"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                error={errors.title}
                                required
                            />

                            <FormSelect
                                label="Tipe / Kategori"
                                name="type"
                                placeholder=""
                                options={[
                                    { value: 'info', label: 'Informasi (Biru)' },
                                    { value: 'warning', label: 'Peringatan (Kuning)' },
                                    { value: 'danger', label: 'Penting / Mendesak (Merah)' },
                                ]}
                                value={data.type}
                                onChange={(e) => setData('type', e.target.value)}
                                error={errors.type}
                                required
                            />

                            <FormTextarea
                                label="Konten / Deskripsi"
                                name="content"
                                rows={4}
                                placeholder="Tulis isi pengumuman di sini..."
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                error={errors.content}
                                required
                            />

                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                                    Lampiran Dokumen (PDF, Maks 5MB)
                                </label>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={(e) => setData('document', e.target.files?.[0] || null)}
                                    className="w-full text-sm border border-slate-200 rounded-sm px-4 py-2.5 bg-white file:mr-4 file:py-1 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                                />
                                {errors.document && (
                                    <p className="text-xs font-semibold text-red-600 mt-1">
                                        {errors.document}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="px-5 py-2 rounded-sm bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200 transition-all"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2 rounded-sm bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 transition-all disabled:opacity-60"
                                >
                                    {isEdit ? 'Perbarui' : 'Terbitkan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Hapus Pengumuman"
                message={`Apakah Anda yakin ingin menghapus pengumuman "${deleteTarget?.title}"?`}
                confirmText="Ya, Hapus"
                variant="danger"
                onConfirm={handleDelete}
                onClose={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
