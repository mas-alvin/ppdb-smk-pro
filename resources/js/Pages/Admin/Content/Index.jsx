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
                                className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${
                                    a.type === 'info'
                                        ? 'bg-blue-600 text-white'
                                        : a.type === 'warning'
                                          ? 'bg-yellow-500 text-green-950'
                                          : 'bg-red-600 text-white'
                                }`}
                            >
                                {a.type === 'danger' ? (
                                    <AlertTriangle className="w-5 h-5" />
                                ) : a.type === 'warning' ? (
                                    <Info className="w-5 h-5" />
                                ) : (
                                    <Megaphone className="w-5 h-5" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-black text-green-950 uppercase tracking-tight">
                                    {a.title}
                                </p>
                                <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{a.content}</p>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400">
                                        <Calendar className="w-3 h-3" /> {a.created_at_formatted}
                                    </span>
                                    {a.document_url && (
                                        <a
                                            href={a.document_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-[10px] font-black text-green-700 bg-green-50 px-2 py-0.5 rounded"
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
                            ? 'bg-blue-50 text-blue-600'
                            : t === 'warning'
                              ? 'bg-yellow-50 text-yellow-700'
                              : 'bg-red-50 text-red-600';
                    return (
                        <span
                            className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest ${cls}`}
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
                        className={`px-3 py-1.5 text-[10px] font-black rounded-lg transition-all uppercase tracking-widest border ${
                            row.original.is_active
                                ? 'bg-green-50 text-green-700 border-green-200'
                                : 'bg-slate-50 text-slate-400 border-slate-200'
                        }`}
                    >
                        {row.original.is_active ? 'TAMPIL' : 'DISEMBUNYIKAN'}
                    </button>
                ),
            },
            {
                id: 'actions',
                header: 'Aksi',
                enableSorting: false,
                meta: { align: 'right' },
                cell: ({ row }) => (
                    <div className="flex items-center justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => openEdit(row.original)}
                            className="p-2 text-slate-400 hover:text-green-950 transition-colors"
                            title="Ubah"
                        >
                            <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setDeleteTarget(row.original)}
                            className="p-2 text-slate-400 hover:text-red-600 transition-colors"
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
        <AdminLayout title="Informasi & Pengumuman" breadcrumbs={[{ label: 'Informasi' }]}>
            <div className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                            Manajemen Informasi &amp; Berita
                        </h2>
                        <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                            Kelola seluruh konten publik, berita, dan pengumuman resmi yang akan tampil pada dashboard portal siswa.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="px-6 py-3 bg-green-900 text-white text-xs font-black uppercase tracking-widest rounded-lg hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> BUAT PENGUMUMAN
                    </button>
                </div>

                <DataTable
                    data={announcements}
                    columns={columns}
                    searchPlaceholder="Cari judul atau isi pengumuman..."
                    emptyTitle="Belum ada pengumuman"
                    emptyDescription="Buat pengumuman baru agar tampil di portal siswa."
                />
            </div>

            {modalOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-green-950/20 backdrop-blur-sm"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest">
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
                                    className="w-full text-sm border border-slate-200 rounded-lg px-4 py-3 bg-white file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-black file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                                />
                                {errors.document && (
                                    <p className="text-xs font-semibold text-red-600 mt-1">
                                        {errors.document}
                                    </p>
                                )}
                                <p className="mt-1 text-[10px] text-slate-400">
                                    Kosongkan jika tidak ada lampiran.
                                </p>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="px-6 py-2.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                                >
                                    BATAL
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-8 py-2.5 rounded-lg bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all disabled:opacity-60"
                                >
                                    {isEdit ? 'PERBARUI' : 'TERBITKAN'}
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
