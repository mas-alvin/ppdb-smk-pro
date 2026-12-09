import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import StudentLayout from '../../Layouts/StudentLayout';
import {
    AlertCircle,
    AlertTriangle,
    BellOff,
    CheckCircle,
    ChevronRight,
    Circle,
    Eye,
    FileDown,
    FileText,
    Megaphone,
    User,
    Users,
} from 'lucide-react';

export default function Dashboard({
    registration = null,
    progress = 0,
    announcements = [],
    activeWave = null,
    remainingQuota = 0,
}) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const dashOffset = 283 - (283 * progress) / 100;

    return (
        <StudentLayout title="Dashboard">
            {/* Hero Banner Hijau (Seragam dengan Landing Page) */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-10 sm:py-14"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                            <User className="w-3.5 h-3.5 text-yellow-400" />
                            <span>Portal Calon Peserta Didik</span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                            Selamat Datang,{' '}
                            <span className="text-yellow-300">{user?.name}!</span>
                        </h1>

                        <p className="text-emerald-50/90 mt-2 text-sm sm:text-base max-w-xl">
                            Kelola formulir pendaftaran, unggah berkas persyaratan, dan pantau progres verifikasi Anda di sini.
                        </p>

                        {registration && (
                            <div className="mt-5 flex flex-wrap gap-3">
                                <a
                                    href="/pendaftaran/download-bukti"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-yellow-400 hover:bg-yellow-300 text-green-950 text-xs sm:text-sm font-extrabold transition shadow-lg shadow-green-950/20"
                                >
                                    <FileDown className="w-4 h-4" />
                                    Unduh Bukti Pendaftaran (PDF)
                                </a>
                                <Link
                                    href="/status"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs sm:text-sm font-bold transition"
                                >
                                    <Eye className="w-4 h-4" />
                                    Lihat Status
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4 bg-white/10 border border-white/20 rounded-lg px-5 py-4 backdrop-blur-xs self-start lg:self-center shrink-0">
                        <div className="size-11 rounded-lg bg-yellow-400 flex items-center justify-center text-green-950 shrink-0 shadow-md">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-emerald-100/80 uppercase tracking-wider">
                                No. Registrasi
                            </p>
                            <p className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                                {registration ? registration.reg_number : 'Belum Terdaftar'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Konten Putih Utama */}
            <section className="py-10 sm:py-12 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">

                {/* Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Main Progress Card */}
                    <div className="lg:col-span-8 relative overflow-hidden bg-green-900 rounded-lg p-6 sm:p-8 text-white shadow-2xl shadow-green-900/20">
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex flex-col xl:flex-row justify-between gap-8 mb-10">
                                <div className="max-w-xl">
                                    <h3 className="text-2xl sm:text-3xl font-black mb-4">
                                        {progress === 100
                                            ? 'Pendaftaran Selesai'
                                            : 'Selesaikan Pendaftaran Anda'}
                                    </h3>

                                    <p className="text-green-100/80 leading-relaxed mb-6 text-sm sm:text-base">
                                        {progress === 100
                                            ? 'Terima kasih, berkas Anda sedang dalam proses verifikasi oleh tim pendaftaran.'
                                            : `Dokumen pendaftaran Anda baru mencapai ${progress}%. Segera lengkapi persyaratan untuk melanjutkan ke tahap verifikasi.`}
                                    </p>

                                    {progress < 100 && (
                                        <Link
                                            href={registration ? '/dokumen' : '/pendaftaran'}
                                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-yellow-500 text-green-950 font-black hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/20"
                                        >
                                            LENGKAPI SEKARANG
                                            <ChevronRight className="w-5 h-5" />
                                        </Link>
                                    )}
                                </div>

                                <div className="flex items-center justify-center">
                                    <div className="relative size-36 sm:size-44 md:size-48 flex items-center justify-center">
                                        <svg className="size-full -rotate-90">
                                            <circle
                                                cx="50%"
                                                cy="50%"
                                                r="45%"
                                                className="fill-none stroke-white/10 stroke-[10]"
                                            />
                                            <circle
                                                cx="50%"
                                                cy="50%"
                                                r="45%"
                                                className="fill-none stroke-yellow-500 stroke-[10] transition-all duration-1000"
                                                style={{
                                                    strokeDasharray: 283,
                                                    strokeDashoffset: dashOffset,
                                                }}
                                            />
                                        </svg>

                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-3xl sm:text-4xl font-black">
                                                {progress}%
                                            </span>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500">
                                                Progress
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 pt-8 border-t border-white/10">
                                <div className={`flex items-center gap-3 ${registration ? '' : 'text-white/50'}`}>
                                    {registration ? (
                                        <CheckCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                                    ) : (
                                        <Circle className="w-5 h-5 shrink-0" />
                                    )}
                                    <span className="text-sm font-medium">Biodata Diri</span>
                                </div>

                                <div className={`flex items-center gap-3 ${progress > 50 ? '' : 'text-white/50'}`}>
                                    {progress > 50 ? (
                                        <CheckCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                                    ) : (
                                        <Circle className="w-5 h-5 shrink-0" />
                                    )}
                                    <span className="text-sm font-medium">Dokumen Wajib</span>
                                </div>

                                <div className={`flex items-center gap-3 ${progress === 100 ? '' : 'text-white/50'}`}>
                                    {progress === 100 ? (
                                        <CheckCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                                    ) : (
                                        <Circle className="w-5 h-5 shrink-0" />
                                    )}
                                    <span className="text-sm font-medium">Selesai</span>
                                </div>

                                <div
                                    className={`flex items-center gap-3 ${
                                        registration && registration.status === 'verified'
                                            ? ''
                                            : 'text-white/50'
                                    }`}
                                >
                                    {registration && registration.status === 'verified' ? (
                                        <CheckCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                                    ) : (
                                        <Circle className="w-5 h-5 shrink-0" />
                                    )}
                                    <span className="text-sm font-medium">Terverifikasi</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sisa Kuota */}
                    <div className="lg:col-span-4 bg-white rounded-lg p-6 sm:p-8 border border-slate-100 shadow-sm flex flex-col justify-between">
                        <div>
                            <div className="size-12 bg-green-900 text-white rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-green-900/20">
                                <Users className="w-6 h-6" />
                            </div>

                            <h4 className="text-xl sm:text-2xl font-black text-green-950 mb-2">
                                Sisa Kuota
                            </h4>

                            {activeWave ? (
                                <>
                                    <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                        Kesempatan pendaftaran untuk{' '}
                                        <span className="font-bold text-green-900 uppercase">
                                            {activeWave.name}
                                        </span>
                                        :
                                    </p>
                                    <div className="flex items-baseline gap-2">
                                        <p className="text-4xl sm:text-5xl font-black text-green-900 mt-3">
                                            {remainingQuota}
                                        </p>
                                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                                            / {activeWave.quota} Kursi
                                        </p>
                                    </div>
                                </>
                            ) : (
                                <div className="py-4 px-6 bg-red-50 border border-red-100 rounded-lg">
                                    <p className="text-sm font-bold text-red-600">Pendaftaran ditutup</p>
                                    <p className="text-[10px] text-red-400 uppercase mt-1">
                                        Nantikan gelombang berikutnya
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                Periode Aktif
                            </p>
                            <p className="font-bold text-green-950 mt-1 uppercase text-sm">
                                {activeWave
                                    ? `${activeWave.start_date_formatted} - ${activeWave.end_date_formatted}`
                                    : 'Tidak Ada'}
                            </p>
                        </div>
                    </div>

                    {/* Pengumuman */}
                    <div className="lg:col-span-12 bg-white rounded-lg p-6 sm:p-8 border border-slate-100 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                            <h3 className="text-lg sm:text-xl font-black text-green-950">
                                Pengumuman Pendaftaran
                            </h3>
                            <div className="px-3 py-1 bg-slate-50 rounded-lg border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                TOTAL {announcements.length} PENGUMUMAN
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[500px] overflow-y-auto pr-2">
                            {announcements.length > 0 ? (
                                announcements.map((announcement) => (
                                    <div
                                        key={announcement.id}
                                        className="flex gap-4 p-4 rounded-xl border border-slate-50 hover:border-green-100 hover:bg-green-50/30 transition-all"
                                    >
                                        <div
                                            className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${
                                                announcement.type === 'info'
                                                    ? 'bg-blue-50 text-blue-600'
                                                    : announcement.type === 'warning'
                                                      ? 'bg-amber-50 text-amber-600'
                                                      : 'bg-red-50 text-red-600'
                                            }`}
                                        >
                                            {announcement.type === 'info' ? (
                                                <Megaphone className="w-5 h-5" />
                                            ) : announcement.type === 'warning' ? (
                                                <AlertTriangle className="w-5 h-5" />
                                            ) : (
                                                <AlertCircle className="w-5 h-5" />
                                            )}
                                        </div>

                                        <div>
                                            <h5 className="font-bold text-green-950 uppercase tracking-tight text-sm">
                                                {announcement.title}
                                            </h5>
                                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                                {announcement.content}
                                            </p>
                                            <div className="flex items-center gap-4 mt-3">
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                                    {announcement.created_at_human}
                                                </p>
                                                {announcement.document_url && (
                                                    <a
                                                        href={announcement.document_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="flex items-center gap-1.5 text-[10px] font-black text-green-700 uppercase tracking-widest hover:text-green-900 bg-white px-2 py-1 rounded border border-green-100 shadow-sm"
                                                    >
                                                        <FileText className="w-3.5 h-3.5" />
                                                        PDF
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-2 py-12 text-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                                    <BellOff className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                                    <p className="text-sm font-bold text-slate-400">
                                        Belum ada pengumuman baru
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                </div>
            </section>
        </StudentLayout>
    );
}
