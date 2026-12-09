import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { ArrowRight, Calendar, FileCheck, Info } from 'lucide-react';

export default function Information({ waves = [] }) {
    return (
        <PublicLayout title="Informasi Pendaftaran">
            {/* Hero Header */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-14 sm:py-20"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                        <Info className="w-4 h-4 text-yellow-400" />
                        <span>Alur, Syarat &amp; Jadwal Gelombang</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                        Informasi Pendaftaran
                    </h1>
                    <p className="text-sm sm:text-lg text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Temukan informasi lengkap mengenai alur, syarat, dan jadwal pendaftaran peserta didik baru SMK Al-Mujtama'.
                    </p>
                </div>
            </section>

            {/* Alur Pendaftaran */}
            <section className="py-12 sm:py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                        <p className="text-xs font-extrabold text-green-700 uppercase tracking-[0.25em] mb-2">
                            Alur Pendaftaran
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-green-950 mb-3">
                            Langkah Mudah Mendaftar
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600">
                            Ikuti langkah-langkah berikut untuk menjadi bagian dari keluarga besar SMK Al-Mujtama'.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                        ].map((item) => (
                            <div
                                key={item.step}
                                className="bg-white rounded-lg p-6 shadow-lg border border-slate-100 text-center"
                            >
                                <div
                                    className={`size-14 rounded-full flex items-center justify-center text-xl font-extrabold mx-auto mb-4 shadow-md ${
                                        item.accent
                                            ? 'bg-yellow-400 text-green-950'
                                            : 'bg-green-900 text-white'
                                    }`}
                                >
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-extrabold text-green-950 mb-1.5">
                                    {item.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Syarat & Jadwal */}
            <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-slate-100">
                            <h3 className="text-xl sm:text-2xl font-extrabold text-green-950 mb-6 flex items-center gap-3">
                                <span className="size-10 rounded-lg bg-green-900 text-white flex items-center justify-center shrink-0">
                                    <FileCheck className="w-5 h-5" />
                                </span>
                                Syarat Pendaftaran
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-extrabold text-green-950 mb-2">
                                        Persyaratan Umum
                                    </h4>
                                    <ul className="list-disc list-inside text-slate-600 text-sm space-y-1.5">
                                        <li>Lulusan SMP/MTs sederajat.</li>
                                        <li>Berusia maksimal 21 tahun pada awal tahun pelajaran baru.</li>
                                        <li>Berkelakuan baik, berkarakter mulia, dan siap mengikuti kegiatan pembelajaran.</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-green-950 mb-2">
                                        Formulir yang Harus Dilengkapi
                                    </h4>
                                    <ul className="list-disc list-inside text-slate-600 text-sm space-y-1.5">
                                        <li><strong>Data Diri Lengkap</strong> (Identitas, NIK, NISN, No. KK, Akta Lahir, dan Alamat Detail).</li>
                                        <li><strong>Data Orang Tua / Wali</strong> (Nama, NIK, Pekerjaan, dan Penghasilan Ayah/Ibu/Wali Kandung).</li>
                                        <li><strong>Kondisi Fisik &amp; Penunjang</strong> (Tinggi/Berat Badan, Jarak Tempuh, No KKS/PKH/KIP jika ada).</li>
                                        <li><strong>Rincian Akademik</strong> (Asal Sekolah &amp; No Ijazah/SKHUN).</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-green-950 mb-2">
                                        Dokumen Wajib Diunggah (Format Gambar/PDF)
                                    </h4>
                                    <ul className="list-disc list-inside text-slate-600 text-sm space-y-1.5">
                                        <li>Scan Kartu Keluarga (KK).</li>
                                        <li>Scan Akta Kelahiran.</li>
                                        <li>Scan Ijazah Terakhir / Surat Keterangan Lulus (SKL).</li>
                                        <li>Scan SKHUN / Transkrip Kelulusan dari SMP/MTs.</li>
                                        <li>Pas Foto Terbaru ukuran 3x4.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-slate-100">
                            <h3 className="text-xl sm:text-2xl font-extrabold text-green-950 mb-6 flex items-center gap-3">
                                <span className="size-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                                    <Calendar className="w-5 h-5" />
                                </span>
                                Jadwal Pendaftaran
                            </h3>
                            <div className="space-y-4">
                                {waves.length > 0 ? (
                                    waves.map((wave) => (
                                        <div
                                            key={wave.id}
                                            className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border border-slate-100 rounded-lg p-4 bg-slate-50/60"
                                        >
                                            <div>
                                                <h4 className="font-extrabold text-green-950">{wave.name}</h4>
                                                <p className="text-slate-500 text-sm">
                                                    {wave.description || 'Pendaftaran Online'}
                                                </p>
                                            </div>
                                            <div className="sm:text-right">
                                                <p className="text-green-900 font-bold text-sm">
                                                    {wave.start_date_formatted} - {wave.end_date_formatted}
                                                </p>
                                                {wave.status === 'open' ? (
                                                    <span className="inline-block mt-1 text-xs px-2.5 py-0.5 rounded-full bg-green-100 text-green-900 font-bold">
                                                        Buka
                                                    </span>
                                                ) : wave.status === 'closed' ? (
                                                    <span className="inline-block mt-1 text-xs px-2.5 py-0.5 rounded-full bg-red-100 text-red-900 font-bold">
                                                        Tutup
                                                    </span>
                                                ) : (
                                                    <span className="inline-block mt-1 text-xs px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-600 font-bold">
                                                        Belum Buka
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center text-slate-500 py-8 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                                        Belum ada jadwal pendaftaran yang diatur.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
                <div className="bg-gradient-to-br from-green-900 to-emerald-800 text-white rounded-lg p-6 sm:p-10 text-center shadow-xl">
                    <h3 className="text-xl sm:text-3xl font-extrabold mb-3">Siap Bergabung?</h3>
                    <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto mb-6">
                        Daftarkan dirimu sekarang juga dan raih masa depan gemilang bersama SMK Al-Mujtama'.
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
