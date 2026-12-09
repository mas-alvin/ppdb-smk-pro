import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { CalendarRange, Plus, X } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { FormInput, FormTextarea } from '../../../components/FormFields';

export default function Index({ stages = [] }) {
    const [alurOpen, setAlurOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, put, processing, errors, clearErrors } = useForm({
        key: '',
        label: '',
        description: '',
        start_date: '',
        end_date: '',
    });

    const openAdd = () => {
        clearErrors();
        setIsEdit(false);
        setEditingId(null);
        setData({ key: '', label: '', description: '', start_date: '', end_date: '' });
        setAlurOpen(true);
    };

    const openEdit = (stage) => {
        clearErrors();
        setIsEdit(true);
        setEditingId(stage.id);
        setData({
            key: stage.key || '',
            label: stage.label || '',
            description: stage.description || '',
            start_date: stage.start_date || '',
            end_date: stage.end_date || '',
        });
        setAlurOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const opts = {
            preserveScroll: true,
            onSuccess: () => setAlurOpen(false),
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        };
        if (isEdit && editingId) {
            put(`/admin/pipeline/${editingId}`, opts);
        } else {
            post('/admin/pipeline', opts);
        }
    };

    const handleToggle = (stageId) => {
        router.patch(`/admin/pipeline/${stageId}/toggle`, {}, { preserveScroll: true });
    };

    return (
        <AdminLayout title="Manajemen Kelulusan" breadcrumbs={[{ label: 'Kelulusan' }]}>
            <div className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                            Seleksi &amp; Manajemen Kelulusan
                        </h2>
                        <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                            Atur tahapan seleksi dan tentukan status kelulusan akhir untuk setiap calon pendaftar di pipeline PPDB.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openAdd}
                        className="px-6 py-3 bg-green-900 text-white text-xs font-black uppercase tracking-widest rounded-lg hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> TAMBAH ALUR
                    </button>
                </div>

                <div className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            Urutan Pipeline PPDB
                        </span>
                    </div>
                    <ol className="divide-y divide-slate-50">
                        {stages.map((stage, i) => (
                            <li
                                key={stage.id}
                                className="p-6 flex flex-col md:flex-row md:items-center gap-6 hover:bg-slate-50/30 transition-colors group"
                            >
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-300 font-black text-sm ${
                                        stage.is_active
                                            ? 'border-green-900 bg-green-900 text-white shadow-lg shadow-green-900/20 scale-105'
                                            : 'border-slate-200 text-slate-400 group-hover:border-slate-300'
                                    }`}
                                >
                                    {i + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-1">
                                        <p className="font-black text-green-950 uppercase tracking-tight text-lg">
                                            {stage.label}
                                        </p>
                                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-bold uppercase tracking-widest">
                                            {stage.key}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-500 mb-2">{stage.description}</p>
                                    {stage.start_date_formatted && stage.end_date_formatted && (
                                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                            <CalendarRange className="w-3.5 h-3.5" />
                                            <span>
                                                {stage.start_date_formatted} - {stage.end_date_formatted}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-6 shrink-0">
                                    <label className="flex items-center gap-3 text-xs font-bold text-slate-600 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={stage.is_active}
                                            onChange={() => handleToggle(stage.id)}
                                            className="rounded-lg border-slate-300 text-green-900 focus:ring-green-900"
                                        />
                                        <span className="uppercase tracking-widest text-[10px]">
                                            {stage.is_active ? 'AKTIF' : 'NONAKTIF'}
                                        </span>
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => openEdit(stage)}
                                        className="px-4 py-2 text-[10px] font-black text-slate-500 border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-green-950 transition-all uppercase tracking-widest"
                                    >
                                        KONFIGURASI
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>

            {alurOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-green-950/20 backdrop-blur-sm"
                    onClick={() => setAlurOpen(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest">
                                {isEdit ? 'Ubah Konfigurasi Tahap' : 'Tambah Alur Baru'}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setAlurOpen(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            {!isEdit && (
                                <FormInput
                                    label="Key Identifikasi (Unik)"
                                    name="key"
                                    placeholder="misal: seleksi_ujian"
                                    value={data.key}
                                    onChange={(e) => setData('key', e.target.value)}
                                    error={errors.key}
                                    required
                                />
                            )}
                            <FormInput
                                label="Nama Tahapan"
                                name="label"
                                placeholder="Nama tahapan"
                                value={data.label}
                                onChange={(e) => setData('label', e.target.value)}
                                error={errors.label}
                                required
                            />
                            <FormTextarea
                                label="Deskripsi Keterangan"
                                name="description"
                                rows={2}
                                placeholder="Penjelasan singkat tahap ini"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                error={errors.description}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <FormInput
                                    type="date"
                                    label="Tanggal Mulai"
                                    name="start_date"
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                    error={errors.start_date}
                                />
                                <FormInput
                                    type="date"
                                    label="Tanggal Selesai"
                                    name="end_date"
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                    error={errors.end_date}
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setAlurOpen(false)}
                                    className="px-6 py-2.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                                >
                                    BATAL
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-8 py-2.5 rounded-lg bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all disabled:opacity-60"
                                >
                                    {isEdit ? 'SIMPAN' : 'TAMBAH'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
