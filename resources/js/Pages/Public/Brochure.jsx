import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { Download, FileText, Info, PhoneCall } from 'lucide-react';

export default function Brochure({ brochurePath, brochureUrl, brochureExtension }) {
    const { appSettings } = usePage().props;
    const academicYear = appSettings?.academic_year || '2026/2027';

    return (
        <PublicLayout title="Brosur Pendaftaran">
            {/* Hero */}
            <section className="relative py-20 overflow-hidden bg-green-900 text-white">
                <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                        backgroundImage: "url('/bg-amt.jpg')",
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center center',
                    }}
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Brosur Pendaftaran</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Unduh brosur resmi Penerimaan Peserta Didik Baru SMK Al-Mujtama' untuk mendapatkan rincian informasi program keahlian, sarana, dan fasilitas kami.
                    </p>
                </div>
            </section>

            {/* Brochure Content */}
            <section className="py-20 bg-slate-50 relative">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    {brochurePath && brochureUrl ? (
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                            <div className="p-6 md:p-8 bg-green-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-lg bg-white/10 flex items-center justify-center text-yellow-400">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-black text-lg">Brosur Resmi PPDB SMK Al-Mujtama'</h3>
                                        <p className="text-white/60 text-xs uppercase tracking-widest font-semibold">
                                            Tahun Pelajaran {academicYear}
                                        </p>
                                    </div>
                                </div>

                                <a
                                    href={brochureUrl}
                                    download
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-green-950 font-black text-sm transition-all shadow-lg shadow-yellow-500/20 active:scale-95"
                                >
                                    <Download className="w-4 h-4" />
                                    UNDUH BROSUR ({(brochureExtension || 'FILE').toUpperCase()})
                                </a>
                            </div>

                            <div className="bg-slate-100 p-4 min-h-[500px] flex items-center justify-center">
                                {brochureExtension === 'pdf' ? (
                                    <iframe
                                        src={brochureUrl}
                                        className="w-full h-[600px] border-none rounded-lg shadow-inner"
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
                        <div className="relative p-12 text-center rounded-2xl bg-white/70 backdrop-blur-xl border border-white/60 shadow-xl">
                            <div className="size-20 bg-green-900/10 text-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Info className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black text-green-950 mb-3">Brosur Belum Tersedia</h3>
                            <p className="text-slate-600 max-w-md mx-auto mb-8 text-sm leading-relaxed">
                                Saat ini panitia pendaftaran sedang mematangkan materi brosur terbaru. Silakan periksa kembali halaman ini beberapa saat lagi, atau hubungi pusat informasi kami.
                            </p>
                            <Link
                                href="/kontak"
                                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-green-900 text-white font-bold text-sm shadow-md hover:bg-green-800 transition-all"
                            >
                                <PhoneCall className="w-4 h-4" />
                                Hubungi Kontak Layanan
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-green-900 text-white text-center">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-3xl font-black mb-4">Ingin Segera Mendaftar?</h3>
                    <p className="text-white/80 mb-8">
                        Pendaftaran online dibuka 24 jam. Segera buat akun Anda dan mulailah mengisi formulir pendaftaran.
                    </p>
                    <Link
                        href="/register"
                        className="inline-block px-8 py-4 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-green-950 font-black text-lg transition-all shadow-xl shadow-yellow-500/30 hover:-translate-y-1"
                    >
                        Mulai Pendaftaran
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}
