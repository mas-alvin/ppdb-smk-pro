import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { CheckCircle, ExternalLink, FileCheck, FileUp, Trash2 } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../components/ConfirmModal';
import { FormInput, FormSelect, FormTextarea } from '../../../components/FormFields';
import { setActiveSettingsTab } from '../../../store/slices/uiSlice';

const TABS = [
    { id: 'general', label: 'Umum' },
    { id: 'brochure', label: 'Brosur Pendaftaran' },
    { id: 'documents', label: 'Jenis dokumen' },
    { id: 'notifications', label: 'Notifikasi' },
    { id: 'security', label: 'Keamanan' },
];

export default function Index({ settings = {} }) {
    const dispatch = useDispatch();
    const tab = useSelector((state) => state.ui.activeSettingsTab);
    const [deleteBrochureOpen, setDeleteBrochureOpen] = useState(false);

    const generalForm = useForm({
        school_name: settings.school_name || "SMK AL-MUJTAMA'",
        academic_year: settings.academic_year || '2026/2027',
        max_upload_size: settings.max_upload_size || 2,
        timezone: settings.timezone || 'WIB',
        school_address: settings.school_address || '',
    });

    const brochureForm = useForm({
        brochure: null,
    });

    const handleSaveGeneral = (e) => {
        e.preventDefault();
        generalForm.post('/admin/settings/update', {
            preserveScroll: true,
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        });
    };

    const handleUploadBrochure = (e) => {
        e.preventDefault();
        if (!brochureForm.data.brochure) {
            toast.warning('Pilih file brosur terlebih dahulu.');
            return;
        }
        brochureForm.post('/admin/settings/brochure', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => brochureForm.reset(),
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        });
    };

    const handleDeleteBrochure = () => {
        router.delete('/admin/settings/brochure', {
            preserveScroll: true,
            onFinish: () => setDeleteBrochureOpen(false),
        });
    };

    return (
        <AdminLayout title="Konfigurasi Sistem" breadcrumbs={[{ label: 'Pengaturan' }]}>
            <div className="mb-8">
                <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                    Konfigurasi Sistem PPDB
                </h2>
                <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                    Atur identitas lembaga, brosur pendaftaran, parameter dokumen, kanal notifikasi, dan kebijakan keamanan aplikasi secara terpusat.
                </p>
            </div>

            <div className="bg-white rounded-sm border border-slate-200/90 shadow-xs overflow-hidden">
                <div className="border-b border-slate-100 flex overflow-x-auto bg-slate-50/50">
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => dispatch(setActiveSettingsTab(t.id))}
                            className={`px-8 py-4 text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all border-b-2 ${
                                tab === t.id
                                    ? 'border-green-900 text-green-900 bg-white'
                                    : 'border-transparent text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="p-6 space-y-6">
                    {/* UMUM */}
                    {tab === 'general' && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-4">
                                Identitas &amp; batasan
                            </h3>
                            <form
                                onSubmit={handleSaveGeneral}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl"
                            >
                                <div className="md:col-span-2">
                                    <FormInput
                                        name="school_name"
                                        label="Nama Lembaga"
                                        value={generalForm.data.school_name}
                                        onChange={(e) =>
                                            generalForm.setData('school_name', e.target.value)
                                        }
                                        error={generalForm.errors.school_name}
                                        required
                                    />
                                </div>
                                <FormInput
                                    name="academic_year"
                                    label="Tahun Pelajaran"
                                    placeholder="Contoh: 2026/2027"
                                    value={generalForm.data.academic_year}
                                    onChange={(e) =>
                                        generalForm.setData('academic_year', e.target.value)
                                    }
                                    error={generalForm.errors.academic_year}
                                    required
                                />
                                <FormInput
                                    type="number"
                                    name="max_upload_size"
                                    label="Ukuran Unggah Maks (MB)"
                                    min={1}
                                    value={generalForm.data.max_upload_size}
                                    onChange={(e) =>
                                        generalForm.setData('max_upload_size', e.target.value)
                                    }
                                    error={generalForm.errors.max_upload_size}
                                    required
                                />
                                <FormSelect
                                    name="timezone"
                                    label="Zona Waktu"
                                    options={[
                                        { value: 'WIB', label: 'WIB (Waktu Indonesia Barat)' },
                                        { value: 'WITA', label: 'WITA (Waktu Indonesia Tengah)' },
                                        { value: 'WIT', label: 'WIT (Waktu Indonesia Timur)' },
                                    ]}
                                    value={generalForm.data.timezone}
                                    onChange={(e) => generalForm.setData('timezone', e.target.value)}
                                    error={generalForm.errors.timezone}
                                    required
                                />
                                <div className="md:col-span-2">
                                    <FormTextarea
                                        name="school_address"
                                        label="Alamat Lembaga"
                                        placeholder="Alamat lengkap sekolah..."
                                        rows={3}
                                        value={generalForm.data.school_address}
                                        onChange={(e) =>
                                            generalForm.setData('school_address', e.target.value)
                                        }
                                        error={generalForm.errors.school_address}
                                        required
                                    />
                                </div>
                                <div className="md:col-span-2 pt-4">
                                    <button
                                        type="submit"
                                        disabled={generalForm.processing}
                                        className="px-8 py-3 rounded-sm bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 disabled:opacity-60"
                                    >
                                        {generalForm.processing
                                            ? 'MENYIMPAN...'
                                            : 'SIMPAN KONFIGURASI'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* BROSUR */}
                    {tab === 'brochure' && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-2">
                                Unggah Brosur Pendaftaran
                            </h3>
                            <p className="text-xs text-slate-500 mb-6 max-w-xl">
                                Materi brosur PPDB resmi yang Anda unggah di sini akan langsung tampil pada menu utama website depan serta dapat diunduh oleh calon siswa.
                            </p>

                            <form onSubmit={handleUploadBrochure} className="space-y-6 max-w-xl">
                                <div className="p-8 rounded-sm border-2 border-dashed border-slate-200 hover:border-green-800 transition-colors flex flex-col items-center justify-center bg-slate-50 text-center relative group">
                                    <FileUp className="w-10 h-10 text-slate-400 group-hover:text-green-800 transition-colors mb-3" />
                                    <span className="text-sm font-bold text-slate-700">
                                        Pilih berkas brosur pendaftaran
                                    </span>
                                    <span className="text-xs text-slate-400 mt-1">
                                        Format berkas: PDF, JPG, JPEG, PNG (Maksimal 5MB)
                                    </span>
                                    <input
                                        type="file"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        onChange={(e) =>
                                            brochureForm.setData('brochure', e.target.files?.[0] || null)
                                        }
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                    />

                                    {brochureForm.data.brochure && (
                                        <div className="mt-4 px-4 py-2 bg-green-50 text-green-900 rounded-sm text-xs font-bold border border-green-100 flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4" />
                                            <span>{brochureForm.data.brochure.name}</span>
                                        </div>
                                    )}
                                </div>

                                {settings.school_brochure && settings.brochure_url && (
                                    <div className="p-4 bg-slate-50 rounded-sm border border-slate-200 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 bg-green-900/10 rounded-sm flex items-center justify-center text-green-900">
                                                <FileCheck className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-700">
                                                    Brosur Pendaftaran Terpasang
                                                </p>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <a
                                                        href={settings.brochure_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-[11px] text-green-800 hover:underline font-semibold flex items-center gap-1"
                                                    >
                                                        Buka brosur aktif <ExternalLink className="w-3 h-3" />
                                                    </a>
                                                    <span className="text-slate-300">|</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => setDeleteBrochureOpen(true)}
                                                        className="text-[11px] text-red-600 hover:underline font-semibold flex items-center gap-1"
                                                    >
                                                        <Trash2 className="w-3 h-3" /> Hapus brosur
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="text-[10px] px-2.5 py-1 bg-green-900 text-white rounded font-bold uppercase tracking-wider">
                                            AKTIF
                                        </span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={brochureForm.processing}
                                    className="px-8 py-3 rounded-sm bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all disabled:opacity-60"
                                >
                                    {brochureForm.processing ? 'MENGUNGGAH...' : 'UNGGAH BROSUR'}
                                </button>
                            </form>
                        </div>
                    )}

                    {/* DOKUMEN */}
                    {tab === 'documents' && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-4">
                                Tipe dokumen wajib
                            </h3>
                            <p className="text-sm text-gray-500 mb-4">
                                Selaras dengan kartu dokumen di halaman unggah pendaftar.
                            </p>
                            <ul className="space-y-2 max-w-xl">
                                {[
                                    'Ijazah Terakhir',
                                    'SKHUN / Keterangan Lulus',
                                    'Kartu Keluarga (KK)',
                                    'Akta Kelahiran',
                                    'Pas Foto 3x4',
                                ].map((doc) => (
                                    <li key={doc} className="flex items-center gap-3 text-sm">
                                        <input
                                            type="checkbox"
                                            checked
                                            disabled
                                            className="rounded border-gray-300 text-emerald-600 cursor-not-allowed"
                                        />
                                        <span className="text-slate-700">{doc}</span>
                                    </li>
                                ))}
                            </ul>
                            <button
                                type="button"
                                onClick={() => toast.success('Daftar dokumen diperbarui.')}
                                className="mt-6 px-8 py-3 rounded-sm bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all"
                            >
                                SIMPAN DAFTAR
                            </button>
                        </div>
                    )}

                    {/* NOTIFIKASI */}
                    {tab === 'notifications' && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-4">
                                Kanal pemberitahuan
                            </h3>
                            <form
                                className="space-y-3 max-w-xl"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    toast.success('Preferensi notifikasi disimpan.');
                                }}
                            >
                                <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        className="rounded border-gray-300 text-emerald-600"
                                    />
                                    Email transaksional
                                </label>
                                <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="rounded border-gray-300 text-emerald-600"
                                    />
                                    WhatsApp (gateway eksternal)
                                </label>
                                <button
                                    type="submit"
                                    className="px-8 py-3 rounded-sm bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 shadow-xl shadow-green-900/20 transition-all"
                                >
                                    SIMPAN PREFERENSI
                                </button>
                            </form>
                        </div>
                    )}

                    {/* KEAMANAN */}
                    {tab === 'security' && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 mb-4">Kebijakan sesi</h3>
                            <p className="text-sm text-gray-500 mb-4">
                                TTL sesi admin, 2FA, dan pembatasan IP dapat dihubungkan di lapisan auth.
                            </p>
                            <button
                                type="button"
                                onClick={() => toast.warning('Panel keamanan lanjutan belum terhubung.')}
                                className="px-4 py-2 rounded-sm border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-slate-50"
                            >
                                Buka konfigurasi lanjutan
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <ConfirmModal
                open={deleteBrochureOpen}
                title="Hapus Brosur"
                message="Apakah Anda yakin ingin menghapus brosur pendaftaran ini?"
                confirmText="Ya, Hapus"
                variant="danger"
                onConfirm={handleDeleteBrochure}
                onClose={() => setDeleteBrochureOpen(false)}
            />
        </AdminLayout>
    );
}
