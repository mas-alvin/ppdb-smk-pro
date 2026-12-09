import React, { useMemo, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { CalendarRange, Edit3, Plus, Trash2, X } from 'lucide-react';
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
                        <div className="font-bold text-slate-900 text-xs">{row.original.name}</div>
                        {row.original.description && (
                            <div className="text-[11px] text-slate-400 line-clamp-1">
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
                    <span className="text-slate-600 text-xs tabular-nums">
                        {row.original.start_date_formatted}
                    </span>
                ),
            },
            {
                accessorKey: 'end_date_formatted',
                header: 'Tanggal Tutup',
                cell: ({ row }) => (
                    <span className="text-slate-600 text-xs tabular-nums">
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
                            <span
                                className={`text-xs font-bold ${
                                    isFull ? 'text-red-600' : 'text-emerald-800'
                                }`}
                            >
                                {row.original.registrations_count} / {row.original.quota}
                            </span>
                            {isFull && (
                                <span className="mt-0.5 px-1.5 py-0.5 bg-red-50 text-red-700 text-[9px] font-bold rounded-sm">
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
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : s === 'closed'
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200';
                    return (
                        <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border text-[11px] font-semibold uppercase ${cls}`}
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
                    <div className="flex items-center justify-end gap-1">
                        <button
                            type="button"
                            onClick={() => openEdit(row.original)}
                            className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-sm transition-colors"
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
            title="Jadwal Gelombang"
            subtitle="Kelola jadwal pembukaan gelombang, tanggal seleksi, dan kuota peserta didik"
            headerIcon={CalendarRange}
            breadcrumbs={[{ label: 'Jadwal' }]}
        >
            <DataTable
                title="Manajemen Gelombang & Jadwal"
                subtitle="Atur pembukaan gelombang pendaftaran, tentukan batas waktu, dan kelola kuota"
                unitLabel="Gelombang"
                data={waves}
                columns={columns}
                searchPlaceholder="Cari nama gelombang..."
                emptyTitle="Belum ada data gelombang"
                emptyDescription="Tambahkan gelombang pendaftaran baru."
                headerRight={
                    <button
                        type="button"
                        onClick={openAdd}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" /> Tambah Gelombang
                    </button>
                }
            />

            {waveOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
                    onClick={() => setWaveOpen(false)}
                >
                    <div
                        className="bg-white rounded-sm shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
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

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

                            <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setWaveOpen(false)}
                                    className="px-5 py-2 rounded-sm bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200 transition-all"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-2 rounded-sm bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 transition-all disabled:opacity-60"
                                >
                                    Simpan Konfigurasi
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
