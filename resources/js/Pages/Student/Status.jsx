import React from 'react';
import { Link } from '@inertiajs/react';
import StudentLayout from '../../Layouts/StudentLayout';
import { Calendar, Check, Circle, Edit3, LayoutDashboard, Loader2, X } from 'lucide-react';

export default function Status({ registration = null, progress = 0, stages = [] }) {
    const dashOffset = 283 - (283 * progress) / 100;

    return (
        <StudentLayout title="Status Pendaftaran">
            {/* Hero Header Hijau */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-10 sm:py-14"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                        <Calendar className="w-4 h-4 text-yellow-400" />
                        <span>Pelacakan Seleksi Real-Time</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-2">
                        Status Pendaftaran
                    </h1>
                    <p className="text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Pantau perkembangan proses seleksi dan verifikasi berkas Anda secara langsung.
                    </p>
                </div>
            </section>

            {/* Konten Putih */}
            <section className="py-10 sm:py-12 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">

                    {/* Main Status Card */}
                    <div className="bg-white rounded-lg p-8 md:p-12 shadow-2xl shadow-slate-200 border border-slate-100 mb-10 overflow-hidden relative">
                        <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                            <div className="relative size-40 md:size-48 flex items-center justify-center shrink-0">
                                <svg className="size-full -rotate-90">
                                    <circle
                                        cx="50%"
                                        cy="50%"
                                        r="45%"
                                        className="fill-none stroke-slate-100 stroke-[12]"
                                    />
                                    <circle
                                        cx="50%"
                                        cy="50%"
                                        r="45%"
                                        className="fill-none stroke-green-600 stroke-[12] transition-all duration-1000"
                                        style={{
                                            strokeDasharray: 283,
                                            strokeDashoffset: dashOffset,
                                        }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-black text-green-950">{progress}%</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Progres
                                    </span>
                                </div>
                            </div>

                            <div className="text-center md:text-left flex-1">
                                <div
                                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest mb-6 ${
                                        registration && registration.status === 'verified'
                                            ? 'bg-emerald-100 text-emerald-800'
                                            : registration && registration.status === 'rejected'
                                              ? 'bg-red-100 text-red-800'
                                              : 'bg-yellow-500 text-green-950'
                                    }`}
                                >
                                    {(!registration ||
                                        (registration.status !== 'verified' &&
                                            registration.status !== 'rejected')) && (
                                        <span className="size-2 bg-green-950 rounded-lg animate-ping" />
                                    )}
                                    {registration
                                        ? registration.status === 'verified'
                                            ? 'Pendaftaran Diterima'
                                            : registration.status === 'rejected'
                                              ? 'Pendaftaran Ditolak'
                                              : 'Tahap Verifikasi Dokumen'
                                        : 'Belum Mendaftar'}
                                </div>

                                <h2 className="text-3xl font-black text-green-950 leading-tight mb-4">
                                    {registration
                                        ? registration.status === 'verified'
                                            ? 'Selamat! Anda Diterima'
                                            : registration.status === 'rejected'
                                              ? 'Pendaftaran Belum Disetujui'
                                              : 'Berkas Sedang Ditinjau'
                                        : 'Ayo Mulai Mendaftar'}
                                </h2>

                                <p className="text-slate-600 leading-relaxed max-w-md">
                                    {registration
                                        ? registration.status === 'verified'
                                            ? 'Proses verifikasi dokumen Anda telah selesai. Silakan tunggu pengumuman jadwal ujian seleksi.'
                                            : registration.status === 'rejected'
                                              ? 'Mohon maaf, pendaftaran Anda belum dapat kami setujui. Silakan hubungi panitia PPDB untuk informasi lebih lanjut.'
                                              : 'Panitia sedang memeriksa keabsahan dokumen yang Anda unggah. Proses ini biasanya memakan waktu 1-3 hari kerja. Harap periksa portal Anda secara berkala.'
                                        : 'Silakan isi formulir pendaftaran dan unggah dokumen pendukung untuk memulai proses seleksi.'}
                                </p>
                            </div>
                        </div>

                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-slate-100">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    ID Pendaftaran
                                </p>
                                <p className="font-bold text-green-950">
                                    {registration ? registration.reg_code : '-'}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    Jurusan Utama
                                </p>
                                <p className="font-bold text-green-950">
                                    {registration ? registration.jurusan_name : '-'}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    Tanggal Update
                                </p>
                                <p className="font-bold text-green-950">
                                    {registration ? registration.updated_at_formatted : '-'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Section */}
                    <div className="bg-white rounded-lg p-8 md:p-10 border border-slate-100 shadow-sm">
                        <h3 className="font-black text-2xl text-green-950 mb-10">Riwayat Perjalanan</h3>

                        <div className="relative space-y-12 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                            {stages.map((stage) => {
                                let isCompleted = false;
                                let isActive = false;

                                switch (stage.key) {
                                    case 'account':
                                        isCompleted = true;
                                        break;
                                    case 'form':
                                        isCompleted = registration !== null;
                                        isActive = !isCompleted;
                                        break;
                                    case 'verify':
                                        isCompleted = registration?.status === 'verified';
                                        isActive =
                                            Boolean(registration) &&
                                            registration.status !== 'verified' &&
                                            registration.status !== 'rejected';
                                        break;
                                    case 'selection':
                                        isCompleted = registration?.status === 'selection_passed';
                                        isActive = registration?.status === 'verified';
                                        break;
                                    case 'announce':
                                        isCompleted = registration?.status === 'accepted';
                                        isActive = registration?.status === 'selection_passed';
                                        break;
                                    default:
                                        break;
                                }

                                const isRejected =
                                    stage.key === 'verify' && registration?.status === 'rejected';

                                return (
                                    <div
                                        key={stage.id}
                                        className={`relative pl-14 ${
                                            !isCompleted && !isActive && !isRejected ? 'opacity-40' : ''
                                        }`}
                                    >
                                        <div
                                            className={`absolute left-0 top-0 size-10 rounded-lg flex items-center justify-center shadow-lg z-10 border-4 border-white ${
                                                isCompleted
                                                    ? 'bg-green-900 text-white shadow-green-900/20'
                                                    : isRejected
                                                      ? 'bg-red-600 text-white shadow-red-600/20'
                                                      : isActive
                                                        ? 'bg-yellow-500 text-green-950 shadow-yellow-500/20'
                                                        : 'bg-slate-100 text-slate-400'
                                            }`}
                                        >
                                            {isCompleted ? (
                                                <Check className="w-5 h-5" />
                                            ) : isRejected ? (
                                                <X className="w-5 h-5" />
                                            ) : isActive ? (
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                            ) : (
                                                <Circle className="w-5 h-5" />
                                            )}
                                        </div>

                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                                            <h4
                                                className={`text-lg font-black ${
                                                    isCompleted || isActive || isRejected
                                                        ? 'text-green-950'
                                                        : 'text-slate-400'
                                                }`}
                                            >
                                                {stage.label}
                                            </h4>

                                            {isCompleted ? (
                                                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg uppercase tracking-wider">
                                                    Selesai
                                                </span>
                                            ) : isRejected ? (
                                                <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-lg uppercase tracking-wider">
                                                    Ditolak
                                                </span>
                                            ) : isActive ? (
                                                <span className="text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-lg uppercase tracking-wider italic animate-pulse">
                                                    Sedang Berjalan
                                                </span>
                                            ) : (
                                                <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg uppercase tracking-wider">
                                                    Belum
                                                </span>
                                            )}
                                        </div>

                                        <p
                                            className={`text-sm mb-2 ${
                                                isCompleted || isActive
                                                    ? 'text-slate-500'
                                                    : 'text-slate-400 italic'
                                            }`}
                                        >
                                            {stage.description}
                                        </p>

                                        {stage.start_date_formatted && stage.end_date_formatted && (
                                            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 w-fit px-2 py-1 rounded">
                                                <Calendar className="w-3.5 h-3.5" />
                                                <span>
                                                    {stage.start_date_formatted} - {stage.end_date_formatted}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Action Grid */}
                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link
                            href="/pendaftaran"
                            className="p-6 bg-green-900 text-white rounded-lg font-black text-center hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 flex flex-col items-center justify-center gap-3 group"
                        >
                            <Edit3 className="w-8 h-8 text-yellow-500 group-hover:scale-110 transition-transform" />
                            <div>
                                <p className="text-lg">LENGKAPI DATA</p>
                                <p className="text-[10px] font-black text-green-400 uppercase tracking-widest">
                                    Update Informasi
                                </p>
                            </div>
                        </Link>
                        <Link
                            href="/dashboard"
                            className="p-6 bg-white text-green-950 rounded-lg font-black text-center border-2 border-green-900/10 hover:bg-slate-50 transition-all flex flex-col items-center justify-center gap-3 group"
                        >
                            <LayoutDashboard className="w-8 h-8 text-green-900 group-hover:scale-110 transition-transform" />
                            <div>
                                <p className="text-lg">DASHBOARD</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    Kembali ke Portal
                                </p>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </StudentLayout>
    );
}
