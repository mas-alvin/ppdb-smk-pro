import React from 'react';
import { Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { ArrowRight, BookOpen, Check, Code, Laptop, School, Scissors, Users } from 'lucide-react';

export default function Profile() {
    return (
        <PublicLayout title="Profile Sekolah">
            {/* Hero Header seragam dengan Welcome.jsx */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-14 sm:py-20"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                        <School className="w-4 h-4 text-yellow-400" />
                        <span>Profil Lembaga · SMK Al-Mujtama'</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                        Profile Sekolah
                    </h1>
                    <p className="text-sm sm:text-lg text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Mengenal lebih dekat SMK Al-Mujtama', lembaga pendidikan vokasi yang memadukan nilai luhur pesantren dan teknologi modern.
                    </p>
                </div>
            </section>

            {/* Visi & Misi */}
            <section className="py-12 sm:py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                        <div>
                            <p className="text-xs font-extrabold text-green-700 uppercase tracking-[0.25em] mb-2">
                                Visi &amp; Misi
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-green-950 mb-4">
                                Arah dan Tujuan Kami
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
                                SMK Al-Mujtama' berkomitmen untuk mencetak generasi yang tidak hanya unggul dalam bidang teknologi dan kejuruan, tetapi juga memiliki pondasi akhlak yang kokoh berdasarkan nilai-nilai Islam.
                            </p>

                            <div className="space-y-4">
                                <div className="flex gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100">
                                    <div className="size-8 rounded-full bg-green-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                                        <Check className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-green-950 mb-1">Visi</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed">
                                            Mewujudkan sumber daya manusia beriman dan bertaqwa, beretos kerja tinggi, dan berkemandirian melalui pendidikan berbasis pondok pesantren yang berakar pada masyarakat madani.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100">
                                    <div className="size-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                                        <Check className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-green-950 mb-1">Misi</h3>
                                        <ul className="text-slate-600 text-sm space-y-1.5 leading-relaxed">
                                            <li>
                                                1. Mensinergikan potensi pondok pesantren dengan stake-holder sehingga memiliki dukungan maksimal terhadap pembentukan SDM berkualitas.
                                            </li>
                                            <li>
                                                2. Membekali siswa dengan keterampilan kecakapan hidup (lifeskill) yang dilandasi moralitas dan kejujuran tinggi.
                                            </li>
                                            <li>
                                                3. Menguatkan pola manajerial sekolah yang berbasis keterampilan, inovatif, dan kreatif guna mempercepat peningkatan mutu.
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-lg overflow-hidden shadow-lg border border-slate-200 aspect-video bg-slate-100">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/y42Kxd_yPEs?si=YfIh6iFc4a4cVOGs"
                                title="Profil SMK Al-Mujtama'"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Keunggulan Kami */}
            <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <p className="text-xs font-extrabold text-green-700 uppercase tracking-[0.25em] mb-2">
                            Keunggulan Kami
                        </p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-950 mb-3">
                            Pendidikan Berkualitas untuk Generasi Masa Depan
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600">
                            Kami memadukan nilai-nilai luhur pesantren dengan kemajuan teknologi modern untuk menciptakan lingkungan belajar yang inspiratif.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white rounded-lg p-6 sm:p-7 shadow-lg border border-slate-100 hover:border-green-200 transition">
                            <div className="w-12 h-12 rounded-lg bg-green-900 text-white flex items-center justify-center mb-5 shadow-md shadow-green-900/20">
                                <BookOpen className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                Kurikulum Terintegrasi
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Perpaduan kurikulum nasional dan kurikulum pesantren yang membentuk kecerdasan intelektual dan spiritual.
                            </p>
                        </div>

                        <div className="bg-white rounded-lg p-6 sm:p-7 shadow-lg border border-slate-100 hover:border-green-200 transition">
                            <div className="w-12 h-12 rounded-lg bg-emerald-600 text-white flex items-center justify-center mb-5 shadow-md shadow-emerald-600/20">
                                <Users className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                Pengajar Berdedikasi
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Tenaga pendidik profesional yang tidak hanya mengajar, tetapi juga menjadi mentor dan teladan bagi siswa.
                            </p>
                        </div>

                        <div className="bg-white rounded-lg p-6 sm:p-7 shadow-lg border border-slate-100 hover:border-green-200 transition sm:col-span-2 lg:col-span-1">
                            <div className="w-12 h-12 rounded-lg bg-yellow-500 text-green-950 flex items-center justify-center mb-5 shadow-md shadow-yellow-500/20">
                                <Laptop className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                Fasilitas Modern
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Laboratorium komputer, workshop, dan area olahraga yang lengkap untuk mendukung proses eksplorasi siswa.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Keahlian */}
            <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <p className="text-xs font-extrabold text-green-700 uppercase tracking-[0.25em] mb-2">
                            Program Keahlian
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-green-950 mb-3">
                            Pilihan Masa Depanmu
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600">
                            Kami menyediakan program keahlian yang relevan dengan kebutuhan industri saat ini.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 sm:p-8 rounded-lg border border-slate-100 shadow-lg hover:border-green-200 transition bg-white flex gap-5">
                            <div className="size-12 sm:size-14 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                <Code className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                    Pengembangan Perangkat Lunak &amp; Gim (PPLG)
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Mempelajari pemrograman web, mobile, desktop, serta pembuatan game interaktif.
                                </p>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8 rounded-lg border border-slate-100 shadow-lg hover:border-green-200 transition bg-white flex gap-5">
                            <div className="size-12 sm:size-14 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                <Scissors className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                    Desain dan Produksi Busana (DPB)
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Mempelajari desain busana, teknik menjahit modern, pola busana, dan kewirausahaan fashion.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
                <div className="bg-gradient-to-br from-green-900 to-emerald-800 text-white rounded-lg p-6 sm:p-10 text-center shadow-xl">
                    <h3 className="text-xl sm:text-3xl font-extrabold mb-3">
                        Siap Menjadi Bagian dari SMK Al-Mujtama'?
                    </h3>
                    <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto mb-6">
                        Segera daftarkan diri Anda secara online dan pilih jurusan impian Anda.
                    </p>
                    <Link
                        href="/register"
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-yellow-400 hover:bg-yellow-300 text-green-950 font-extrabold transition shadow-lg"
                    >
                        Daftar Sekarang <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}
