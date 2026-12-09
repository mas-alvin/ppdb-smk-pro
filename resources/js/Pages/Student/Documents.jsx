import React, { useRef } from 'react';
import { router } from '@inertiajs/react';
import { toast } from 'react-toastify';
import StudentLayout from '../../Layouts/StudentLayout';
import {
    AlertTriangle,
    CheckCircle,
    Eye,
    FileCheck,
    FileDigit,
    FileText,
    Image as ImageIcon,
    PlusCircle,
    RefreshCw,
    Upload,
    Users,
    XCircle,
} from 'lucide-react';

const DOC_TYPES = [
    {
        type: 'ijazah',
        name: 'Ijazah Terakhir',
        desc: 'Scan Ijazah asli bagian depan dan belakang.',
        Icon: FileText,
    },
    {
        type: 'skhun',
        name: 'SKHUN / Surat Keterangan Lulus',
        desc: 'Scan asli atau fotokopi legalisir.',
        Icon: FileCheck,
    },
    {
        type: 'kk',
        name: 'Kartu Keluarga',
        desc: 'Scan asli Kartu Keluarga terbaru.',
        Icon: Users,
    },
    {
        type: 'akta',
        name: 'Akta Kelahiran',
        desc: 'Scan asli Akta Kelahiran.',
        Icon: FileDigit,
    },
    {
        type: 'pasfoto',
        name: 'Pas Foto 3x4',
        desc: 'Foto terbaru dengan latar belakang merah.',
        Icon: ImageIcon,
    },
];

export default function Documents({ documents = {}, hasRegistration = false }) {
    const fileInputRefs = useRef({});

    const handleFileChange = (type, e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!hasRegistration) {
            toast.error('Anda harus menyelesaikan pengisian formulir pendaftaran terlebih dahulu.');
            e.target.value = '';
            return;
        }

        const formData = new FormData();
        formData.append('document_type', type);
        formData.append('file', file);

        router.post('/dokumen/store', formData, {
            forceFormData: true,
            preserveScroll: true,
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
            onFinish: () => {
                e.target.value = '';
            },
        });
    };

    return (
        <StudentLayout title="Dokumen Persyaratan">
            {/* Hero Header Hijau */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-10 sm:py-14"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                        <FileText className="w-4 h-4 text-yellow-400" />
                        <span>Kelengkapan Berkas PPDB</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-2">
                        Dokumen Persyaratan
                    </h1>
                    <p className="text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Unggah dokumen pendukung untuk memverifikasi data pendaftaran Anda dengan jelas dan akurat.
                    </p>
                </div>
            </section>

            {/* Konten Putih */}
            <section className="py-10 sm:py-12 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">

                    <div className="grid grid-cols-1 gap-6">
                        {DOC_TYPES.map((info) => {
                            const userDoc = documents[info.type];
                            const status = userDoc ? userDoc.status : 'missing';

                            const statusClassMap = {
                                missing: 'bg-slate-100 text-slate-500',
                                pending: 'bg-yellow-100 text-yellow-700',
                                verified: 'bg-emerald-100 text-emerald-700',
                                rejected: 'bg-red-100 text-red-700',
                            };

                            const iconClassMap = {
                                missing: 'bg-slate-300 text-slate-600',
                                pending: 'bg-yellow-500 text-yellow-950 shadow-yellow-500/20',
                                verified: 'bg-green-900 text-white shadow-green-900/20',
                                rejected: 'bg-red-500 text-white shadow-red-500/20',
                            };

                            const statusLabelMap = {
                                missing: 'BELUM DIUNGGAH',
                                pending: 'MENUNGGU VERIFIKASI',
                                verified: 'TERVERIFIKASI',
                                rejected: 'DITOLAK',
                            };

                            return (
                                <div
                                    key={info.type}
                                    className="group bg-white p-6 rounded-lg shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:shadow-xl hover:shadow-slate-200 hover:-translate-y-1"
                                >
                                    <div className="flex gap-6">
                                        <div
                                            className={`size-16 rounded-lg flex items-center justify-center shrink-0 shadow-lg ${iconClassMap[status]}`}
                                        >
                                            {status === 'verified' ? (
                                                <CheckCircle className="w-7 h-7" />
                                            ) : status === 'rejected' ? (
                                                <XCircle className="w-7 h-7" />
                                            ) : (
                                                <Upload className="w-7 h-7" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-black text-xl text-green-950 mb-1">
                                                {info.name}
                                            </h3>
                                            <p className="text-sm text-slate-500 max-w-xs">{info.desc}</p>

                                            {status === 'rejected' && userDoc?.admin_note && (
                                                <p className="text-xs text-red-500 mt-1 font-bold">
                                                    Catatan: {userDoc.admin_note}
                                                </p>
                                            )}

                                            <div className="mt-3 flex items-center gap-3">
                                                <span
                                                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${statusClassMap[status]}`}
                                                >
                                                    {statusLabelMap[status]}
                                                </span>
                                                {userDoc && (
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase italic">
                                                        {userDoc.updated_at_human}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        {userDoc && (
                                            <a
                                                href={userDoc.file_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="px-5 py-2.5 text-sm font-black text-green-900 bg-white border-2 border-green-900/10 hover:bg-slate-50 rounded-lg transition-all flex items-center gap-2"
                                            >
                                                <Eye className="w-4 h-4" /> PREVIEW
                                            </a>
                                        )}

                                        {status !== 'verified' && (
                                            <div className="relative">
                                                <input
                                                    ref={(el) => (fileInputRefs.current[info.type] = el)}
                                                    type="file"
                                                    accept=".pdf,.jpg,.jpeg,.png"
                                                    onChange={(e) => handleFileChange(info.type, e)}
                                                    className="hidden"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => fileInputRefs.current[info.type]?.click()}
                                                    className="px-8 py-2.5 text-sm font-black bg-green-900 text-white rounded-lg shadow-xl shadow-green-900/20 hover:bg-green-800 transition-all flex items-center gap-2"
                                                >
                                                    {userDoc ? (
                                                        <RefreshCw className="w-4 h-4" />
                                                    ) : (
                                                        <PlusCircle className="w-4 h-4" />
                                                    )}
                                                    {userDoc ? 'GANTI' : 'UNGGAH'}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Important Note */}
                    <div className="mt-12 bg-green-900 rounded-lg p-8 text-white relative overflow-hidden">
                        <div
                            className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay"
                            style={{
                                backgroundImage: "url('/batik-pattern.png')",
                                backgroundSize: '200px',
                                backgroundRepeat: 'repeat',
                            }}
                        />
                        <div className="relative z-10 flex gap-6">
                            <div className="size-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                                <AlertTriangle className="w-6 h-6 text-yellow-500" />
                            </div>
                            <div>
                                <h4 className="text-lg font-black text-white mb-2 uppercase tracking-wide">
                                    Pemberitahuan Penting
                                </h4>
                                <p className="text-green-100/70 text-sm leading-relaxed">
                                    Pastikan semua dokumen yang diunggah terbaca dengan jelas (tidak buram/gelap). Format yang diizinkan adalah{' '}
                                    <span className="text-yellow-500 font-bold">PDF, JPG, atau PNG</span> dengan ukuran file maksimal{' '}
                                    <span className="text-yellow-500 font-bold">2MB</span> per dokumen. Dokumen yang tidak terbaca akan menghambat proses verifikasi.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </StudentLayout>
    );
}
