import React, { useMemo, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { Edit3, Plus, Trash2, X } from 'lucide-react';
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
                    <span className="font-black text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded text-xs">
                        {row.original.kode_jurusan}
                    </span>
                ),
            },
            {
                accessorKey: 'nama_jurusan',
                header: 'Nama Jurusan',
                cell: ({ row }) => (
                    <div>
                        <div className="font-bold text-slate-800">{row.original.nama_jurusan}</div>
                        <div className="text-xs text-slate-400 mt-1 line-clamp-1">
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
                        className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                            row.original.is_active
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-500'
                        }`}
                    >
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
                    <div className="flex items-center justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => openEdit(row.original)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                            title="Edit"
                        >
                            <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setDeleteTarget(row.original)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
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
        <AdminLayout title="Kelola Jurusan" breadcrumbs={[{ label: 'Jurusan' }]}>
            <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-black text-green-950">Daftar Jurusan</h2>
                        <p className="text-slate-500 text-sm">
                            Kelola kompetensi keahlian yang tersedia untuk pendaftaran.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="px-6 py-3 bg-emerald-900 text-white font-black rounded-lg shadow-xl shadow-emerald-900/20 hover:bg-emerald-800 transition-all flex items-center gap-2 text-xs uppercase tracking-widest"
                    >
                        <Plus className="w-4 h-4" />
                        TAMBAH JURUSAN
                    </button>
                </div>

                <DataTable
                    data={jurusans}
                    columns={columns}
                    searchPlaceholder="Cari nama atau kode jurusan..."
                    emptyTitle="Belum ada data jurusan"
                    emptyDescription="Tambahkan jurusan baru untuk memulai."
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
                                    {isEdit ? 'SIMPAN PERUBAHAN' : 'TAMBAHKAN'}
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
