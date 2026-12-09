import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { Calendar, FileCheck } from 'lucide-react';

export default function Information({ waves = [] }) {
    return (
        <PublicLayout title="Informasi Pendaftaran">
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
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Informasi Pendaftaran</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Temukan informasi lengkap mengenai alur, syarat, dan jadwal pendaftaran peserta didik baru SMK Al-Mujtama'.
                    </p>
                </div>
            </section>

            {/* Alur Pendaftaran */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-sm font-black text-yellow-600 uppercase tracking-[0.3em] mb-4">
                            Alur Pendaftaran
                        </h2>
                        <h3 className="text-3xl font-black text-green-950 mb-6">Langkah Mudah Mendaftar</h3>
                        <p className="text-slate-600 text-lg">
                            Ikuti langkah-langkah berikut untuk menjadi bagian dari keluarga besar SMK Al-Mujtama'.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            {
                                step: 1,
                                title: 'Buat Akun',
                                desc: 'Calon siswa membuat akun pendaftaran di website PPDB ini.',
                                accent: false,
                            },
                            {
                                step: 2,
                                title: 'Isi Formulir',
                                desc: 'Melengkapi data diri, data orang tua, dan nilai rapor.',
                                accent: false,
                            },
                            {
                                step: 3,
                                title: 'Unggah Berkas',
                                desc: 'Mengunggah dokumen persyaratan seperti KK, Akta, dll.',
                                accent: false,
                            },
                            {
                                step: 4,
                                title: 'Verifikasi',
                                desc: 'Menunggu panitia memverifikasi berkas dan mengumumkan hasil.',
                                accent: true,
                            },
                        ].map((item, idx) => (
                            <div key={item.step} className="relative text-center">
                                <div
                                    className={`size-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg ${
                                        item.accent
                                            ? 'bg-yellow-500 text-green-950 shadow-yellow-500/20'
                                            : 'bg-green-900 text-white shadow-green-900/20'
                                    }`}
                                >
                                    {item.step}
                                </div>
                                <h4 className="text-xl font-bold text-green-950 mb-2">{item.title}</h4>
                                <p className="text-slate-600 text-sm">{item.desc}</p>
                                {idx < 3 && (
                                    <div className="hidden md:block absolute top-8 left-[60%] right-0 h-0.5 bg-slate-200" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Syarat & Jadwal */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100">
                            <h3 className="text-2xl font-black text-green-950 mb-6 flex items-center gap-3">
                                <FileCheck className="text-green-900 w-7 h-7" />
                                Syarat Pendaftaran
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-bold text-green-950 mb-2">Persyaratan Umum</h4>
                                    <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
                                        <li>Lulusan SMP/MTs sederajat.</li>
                                        <li>Berusia maksimal 21 tahun pada awal tahun pelajaran baru.</li>
                                        <li>Berkelakuan baik, berkarakter mulia, dan siap mengikuti kegiatan pembelajaran.</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-green-950 mb-2">Formulir yang Harus Dilengkapi</h4>
                                    <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
                                        <li><strong>Data Diri Lengkap</strong> (Identitas, NIK, NISN, No. KK, Akta Lahir, dan Alamat Detail).</li>
                                        <li><strong>Data Orang Tua / Wali</strong> (Nama, NIK, Pekerjaan, dan Penghasilan Ayah/Ibu/Wali Kandung).</li>
                                        <li><strong>Kondisi Fisik &amp; Penunjang</strong> (Tinggi/Berat Badan, Jarak Tempuh, No KKS/PKH/KIP jika ada).</li>
                                        <li><strong>Rincian Akademik</strong> (Asal Sekolah &amp; No Ijazah/SKHUN).</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-green-950 mb-2">Dokumen Wajib Diunggah (Format Gambar/PDF)</h4>
                                    <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
                                        <li>Scan Kartu Keluarga (KK).</li>
                                        <li>Scan Akta Kelahiran.</li>
                                        <li>Scan Ijazah Terakhir / Surat Keterangan Lulus (SKL).</li>
                                        <li>Scan SKHUN / Transkrip Kelulusan dari SMP/MTs.</li>
                                        <li>Pas Foto Terbaru ukuran 3x4.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100">
                            <h3 className="text-2xl font-black text-green-950 mb-6 flex items-center gap-3">
                                <Calendar className="text-green-900 w-7 h-7" />
                                Jadwal Pendaftaran
                            </h3>
                            <div className="space-y-6">
                                {waves.length > 0 ? (
                                    waves.map((wave) => (
                                        <div
                                            key={wave.id}
                                            className="flex justify-between items-center border-b border-slate-100 pb-4"
                                        >
                                            <div>
                                                <h4 className="font-bold text-green-950">{wave.name}</h4>
                                                <p className="text-slate-500 text-sm">
                                                    {wave.description || 'Pendaftaran Online'}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-green-900 font-bold">
                                                    {wave.start_date_formatted} - {wave.end_date_formatted}
                                                </p>
                                                {wave.status === 'open' ? (
                                                    <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-900 font-bold">
                                                        Buka
                                                    </span>
                                                ) : wave.status === 'closed' ? (
                                                    <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-900 font-bold">
                                                        Tutup
                                                    </span>
                                                ) : (
                                                    <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-500 font-bold">
                                                        Belum Buka
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center text-slate-500 py-4">
                                        Belum ada jadwal pendaftaran yang diatur.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-green-900 text-white text-center">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-3xl font-black mb-4">Siap Bergabung?</h3>
                    <p className="text-white/80 mb-8">
                        Daftarkan dirimu sekarang juga dan raih masa depan gemilang bersama SMK Al-Mujtama'.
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
