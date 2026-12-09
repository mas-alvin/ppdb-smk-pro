import React, { useMemo, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { Edit3, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import DataTable from '../../../components/DataTable';
import ConfirmModal from '../../../components/ConfirmModal';
import { FormInput, FormSelect, FormTextarea } from '../../../components/FormFields';

export default function Index({ waves = [] }) {
    const [waveOpen, setWaveOpen] = useState(false);
    const [mode, setMode] = useState('add');
    const [editingId, setEditingId] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const { data, setData, post, put, processing, errors, clearErrors } = useForm({
        name: '',
        start_date: '',
        end_date: '',
        quota: 0,
        status: 'draft',
        description: '',
    });

    const openAdd = () => {
        clearErrors();
        setMode('add');
        setEditingId(null);
        setData({
            name: '',
            start_date: '',
            end_date: '',
            quota: 0,
            status: 'draft',
            description: '',
        });
        setWaveOpen(true);
    };

    const openEdit = (w) => {
        clearErrors();
        setMode('edit');
        setEditingId(w.id);
        setData({
            name: w.name || '',
            start_date: w.start_date || '',
            end_date: w.end_date || '',
            quota: w.quota ?? 0,
            status: w.status || 'draft',
            description: w.description || '',
        });
        setWaveOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const opts = {
            preserveScroll: true,
            onSuccess: () => setWaveOpen(false),
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        };
        if (mode === 'edit' && editingId) {
            put(`/admin/schedule/${editingId}`, opts);
        } else {
            post('/admin/schedule', opts);
        }
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/admin/schedule/${deleteTarget.id}`, {
            preserveScroll: true,
            onFinish: () => setDeleteTarget(null),
        });
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'name',
                header: 'Nama Gelombang',
                cell: ({ row }) => (
                    <div>
                        <div className="font-black text-green-950 uppercase tracking-tight">
                            {row.original.name}
                        </div>
                        {row.original.description && (
                            <div className="text-[10px] text-slate-400 line-clamp-1">
                                {row.original.description}
                            </div>
                        )}
                    </div>
                ),
            },
            {
                accessorKey: 'start_date_formatted',
                header: 'Tanggal Buka',
                cell: ({ row }) => (
                    <span className="text-slate-500 text-sm tabular-nums">
                        {row.original.start_date_formatted}
                    </span>
                ),
            },
            {
                accessorKey: 'end_date_formatted',
                header: 'Tanggal Tutup',
                cell: ({ row }) => (
                    <span className="text-slate-500 text-sm tabular-nums">
                        {row.original.end_date_formatted}
                    </span>
                ),
            },
            {
                accessorKey: 'quota',
                header: 'Kuota',
                meta: { align: 'right' },
                cell: ({ row }) => {
                    const isFull = row.original.registrations_count >= row.original.quota;
                    return (
                        <div className="flex flex-col items-end tabular-nums">
                            <div
                                className={`text-sm font-black ${
                                    isFull ? 'text-red-600' : 'text-green-900'
                                }`}
                            >
                                {row.original.registrations_count} / {row.original.quota}
                            </div>
                            <div className="text-[9px] text-slate-400 uppercase tracking-widest mt-0.5">
                                Terisi / Total
                            </div>
                            {isFull && (
                                <span className="mt-1 px-1.5 py-0.5 bg-red-100 text-red-700 text-[8px] font-black rounded uppercase">
                                    Penuh
                                </span>
                            )}
                        </div>
                    );
                },
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => {
                    const s = row.original.status;
                    const cls =
                        s === 'open'
                            ? 'bg-green-100 text-green-800'
                            : s === 'closed'
                              ? 'bg-red-100 text-red-600'
                              : 'bg-slate-100 text-slate-600';
                    return (
                        <span
                            className={`inline-flex px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${cls}`}
                        >
                            {s}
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
                        <button
                            type="button"
                            onClick={() => openEdit(row.original)}
                            className="p-2 text-green-700 hover:text-green-900 hover:bg-green-50 rounded-lg transition-colors"
                            title="Edit"
                        >
                            <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setDeleteTarget(row.original)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
        <AdminLayout title="Jadwal Gelombang" breadcrumbs={[{ label: 'Jadwal' }]}>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                            Manajemen Gelombang &amp; Jadwal
                        </h2>
                        <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                            Atur pembukaan gelombang pendaftaran, tentukan batas waktu, dan kelola kuota penerimaan siswa untuk setiap periode.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openAdd}
                        className="px-6 py-2.5 rounded-lg bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> TAMBAH GELOMBANG
                    </button>
                </div>

                <DataTable
                    data={waves}
                    columns={columns}
                    searchPlaceholder="Cari nama gelombang..."
                    emptyTitle="Belum ada data gelombang"
                    emptyDescription="Tambahkan gelombang pendaftaran baru."
                />
            </div>

            {waveOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-green-950/20 backdrop-blur-sm"
                    onClick={() => setWaveOpen(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest">
                                {mode === 'add'
                                    ? 'Tambah Gelombang Baru'
                                    : 'Ubah Konfigurasi Gelombang'}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setWaveOpen(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <FormInput
                                        label="Nama Gelombang"
                                        name="name"
                                        placeholder="Contoh: Gelombang III"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        error={errors.name}
                                        required
                                    />
                                </div>
                                <FormInput
                                    type="date"
                                    label="Tanggal Buka"
                                    name="start_date"
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                    error={errors.start_date}
                                    required
                                />
                                <FormInput
                                    type="date"
                                    label="Tanggal Tutup"
                                    name="end_date"
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                    error={errors.end_date}
                                    required
                                />
                                <FormInput
                                    type="number"
                                    label="Kuota Pendaftar"
                                    name="quota"
                                    value={data.quota}
                                    onChange={(e) => setData('quota', e.target.value)}
                                    error={errors.quota}
                                    required
                                />
                                <FormSelect
                                    label="Status"
                                    name="status"
                                    options={[
                                        { value: 'draft', label: 'DRAF' },
                                        { value: 'open', label: 'BUKA' },
                                        { value: 'closed', label: 'TUTUP' },
                                    ]}
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    error={errors.status}
                                    required
                                />
                                <div className="md:col-span-2">
                                    <FormTextarea
                                        label="Deskripsi / Catatan"
                                        name="description"
                                        rows={2}
                                        placeholder="Catatan tambahan untuk gelombang ini..."
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        error={errors.description}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setWaveOpen(false)}
                                    className="px-6 py-2.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                                >
                                    BATAL
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-8 py-2.5 rounded-lg bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all disabled:opacity-60"
                                >
                                    SIMPAN KONFIGURASI
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Hapus Gelombang"
                message={`Apakah Anda yakin ingin menghapus gelombang "${deleteTarget?.name}"?`}
                confirmText="Ya, Hapus"
                variant="danger"
                onConfirm={handleDelete}
                onClose={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
