import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { ArrowRight, BookOpen, Download, FileText, Info, PhoneCall } from 'lucide-react';

export default function Brochure({ brochurePath, brochureUrl, brochureExtension }) {
    const { appSettings } = usePage().props;
    const academicYear = appSettings?.academic_year || '2026/2027';

    return (
        <PublicLayout title="Brosur Pendaftaran">
            {/* Hero Header */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-14 sm:py-20"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                        <BookOpen className="w-4 h-4 text-yellow-400" />
                        <span>Brosur Resmi · Tahun Ajaran {academicYear}</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                        Brosur Pendaftaran
                    </h1>
                    <p className="text-sm sm:text-lg text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Unduh brosur resmi Penerimaan Peserta Didik Baru SMK Al-Mujtama' untuk mendapatkan rincian informasi program keahlian, sarana, dan fasilitas kami.
                    </p>
                </div>
            </section>

            {/* Brochure Content */}
            <section className="py-12 sm:py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    {brochurePath && brochureUrl ? (
                        <div className="bg-white rounded-lg shadow-lg border border-slate-100 overflow-hidden">
                            <div className="p-5 sm:p-7 bg-green-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-lg bg-white/10 flex items-center justify-center text-yellow-400 shrink-0">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h2 className="font-extrabold text-base sm:text-lg">
                                            Brosur Resmi PPDB SMK Al-Mujtama'
                                        </h2>
                                        <p className="text-emerald-100/80 text-xs uppercase tracking-widest font-semibold">
                                            Tahun Pelajaran {academicYear}
                                        </p>
                                    </div>
                                </div>

                                <a
                                    href={brochureUrl}
                                    download
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-yellow-400 hover:bg-yellow-300 text-green-950 font-extrabold text-sm transition shadow-lg"
                                >
                                    <Download className="w-4 h-4" />
                                    UNDUH BROSUR ({(brochureExtension || 'FILE').toUpperCase()})
                                </a>
                            </div>

                            <div className="bg-slate-50 p-4 min-h-[400px] sm:min-h-[500px] flex items-center justify-center">
                                {brochureExtension === 'pdf' ? (
                                    <iframe
                                        src={brochureUrl}
                                        className="w-full h-[500px] sm:h-[600px] border-none rounded-lg"
                                        title="Brosur PPDB"
                                    />
                                ) : (
                                    <img
                                        src={brochureUrl}
                                        alt="Brosur PPDB"
                                        className="max-w-full h-auto rounded-lg shadow-md object-contain"
                                    />
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="p-8 sm:p-12 text-center rounded-lg bg-slate-50 border border-slate-200 shadow-sm">
                            <div className="size-16 bg-green-900/10 text-green-900 rounded-full flex items-center justify-center mx-auto mb-5">
                                <Info className="w-8 h-8" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-extrabold text-green-950 mb-3">
                                Brosur Belum Tersedia
                            </h2>
                            <p className="text-slate-600 max-w-md mx-auto mb-6 text-sm leading-relaxed">
                                Saat ini panitia pendaftaran sedang mematangkan materi brosur terbaru. Silakan periksa kembali halaman ini beberapa saat lagi, atau hubungi pusat informasi kami.
                            </p>
                            <Link
                                href="/kontak"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-green-800 hover:bg-green-900 text-white font-bold text-sm shadow-md transition"
                            >
                                <PhoneCall className="w-4 h-4" />
                                Hubungi Kontak Layanan
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Banner */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
                <div className="bg-gradient-to-br from-green-900 to-emerald-800 text-white rounded-lg p-6 sm:p-10 text-center shadow-xl">
                    <h3 className="text-xl sm:text-3xl font-extrabold mb-3">Ingin Segera Mendaftar?</h3>
                    <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto mb-6">
                        Pendaftaran online dibuka 24 jam. Segera buat akun Anda dan mulailah mengisi formulir pendaftaran.
                    </p>
                    <Link
                        href="/register"
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-yellow-400 hover:bg-yellow-300 text-green-950 font-extrabold transition shadow-lg"
                    >
                        Mulai Pendaftaran <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}
