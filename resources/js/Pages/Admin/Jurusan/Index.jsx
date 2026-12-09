import React, { useMemo, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { BookOpen, Edit3, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import DataTable from '../../../components/DataTable';
import ConfirmModal from '../../../components/ConfirmModal';
import { FormInput, FormSelect, FormTextarea } from '../../../components/FormFields';

export default function Index({ jurusans = [] }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nama_jurusan: '',
        kode_jurusan: '',
        deskripsi: '',
        is_active: '1',
    });

    const openCreate = () => {
        clearErrors();
        reset();
        setData({ nama_jurusan: '', kode_jurusan: '', deskripsi: '', is_active: '1' });
        setIsEdit(false);
        setEditingId(null);
        setModalOpen(true);
    };

    const openEdit = (j) => {
        clearErrors();
        setData({
            nama_jurusan: j.nama_jurusan || '',
            kode_jurusan: j.kode_jurusan || '',
            deskripsi: j.deskripsi || '',
            is_active: j.is_active ? '1' : '0',
        });
        setIsEdit(true);
        setEditingId(j.id);
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const opts = {
            preserveScroll: true,
            onSuccess: () => setModalOpen(false),
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        };
        if (isEdit && editingId) {
            put(`/admin/jurusan/${editingId}`, opts);
        } else {
            post('/admin/jurusan', opts);
        }
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/admin/jurusan/${deleteTarget.id}`, {
            preserveScroll: true,
            onFinish: () => setDeleteTarget(null),
        });
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'kode_jurusan',
                header: 'Kode',
                cell: ({ row }) => (
                    <span className="font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-sm text-[11px]">
                        {row.original.kode_jurusan}
                    </span>
                ),
            },
            {
                accessorKey: 'nama_jurusan',
                header: 'Nama Jurusan',
                cell: ({ row }) => (
                    <div>
                        <div className="font-bold text-slate-800 text-xs">{row.original.nama_jurusan}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                            {row.original.deskripsi || 'Tidak ada deskripsi'}
                        </div>
                    </div>
                ),
            },
            {
                accessorKey: 'is_active',
                header: 'Status',
                cell: ({ row }) => (
                    <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border text-[11px] font-semibold ${
                            row.original.is_active
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}
                    >
                        <span
                            className={`size-1.5 rounded-full ${
                                row.original.is_active ? 'bg-emerald-500' : 'bg-slate-400'
                            }`}
                        />
                        {row.original.is_active ? 'Aktif' : 'Non-Aktif'}
                    </span>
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
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-sm transition-colors"
                            title="Edit"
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
            title="Manajemen Jurusan"
            subtitle="Atur program kompetensi keahlian yang dibuka pada penerimaan peserta didik baru"
            headerIcon={BookOpen}
            breadcrumbs={[{ label: 'Jurusan' }]}
        >
            <DataTable
                title="Daftar Kompetensi Keahlian (Jurusan)"
                subtitle="Kelola kompetensi keahlian yang tersedia untuk pendaftaran PPDB"
                unitLabel="Jurusan"
                data={jurusans}
                columns={columns}
                searchPlaceholder="Cari nama atau kode jurusan..."
                emptyTitle="Belum ada data jurusan"
                emptyDescription="Tambahkan jurusan baru untuk memulai."
                headerRight={
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-sm text-xs transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Tambah Jurusan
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
                                {isEdit ? 'Ubah Informasi Jurusan' : 'Tambah Jurusan Baru'}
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
                                label="Nama Jurusan"
                                name="nama_jurusan"
                                placeholder="Contoh: Pengembangan Perangkat Lunak & Gim"
                                value={data.nama_jurusan}
                                onChange={(e) => setData('nama_jurusan', e.target.value)}
                                error={errors.nama_jurusan}
                                required
                            />
                            <FormInput
                                label="Kode Jurusan"
                                name="kode_jurusan"
                                placeholder="Contoh: PPLG"
                                value={data.kode_jurusan}
                                onChange={(e) => setData('kode_jurusan', e.target.value)}
                                error={errors.kode_jurusan}
                                required
                            />
                            <FormTextarea
                                label="Deskripsi"
                                name="deskripsi"
                                placeholder="Masukkan deskripsi kompetensi keahlian..."
                                rows={3}
                                value={data.deskripsi}
                                onChange={(e) => setData('deskripsi', e.target.value)}
                                error={errors.deskripsi}
                            />
                            <FormSelect
                                label="Status"
                                name="is_active"
                                options={[
                                    { value: '1', label: 'Aktif' },
                                    { value: '0', label: 'Non-Aktif' },
                                ]}
                                value={data.is_active}
                                onChange={(e) => setData('is_active', e.target.value)}
                                error={errors.is_active}
                                required
                            />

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
                                    {isEdit ? 'Simpan Perubahan' : 'Tambahkan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Hapus Jurusan"
                message={`Apakah Anda yakin ingin menghapus jurusan "${deleteTarget?.nama_jurusan}"?`}
                confirmText="Ya, Hapus"
                variant="danger"
                onConfirm={handleDelete}
                onClose={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
