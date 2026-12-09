import React from 'react';
import PublicLayout from '../../Layouts/PublicLayout';
import { BookOpen, Check, Code, Laptop, Scissors, Users } from 'lucide-react';

export default function Profile() {
    return (
        <PublicLayout title="Profil Sekolah">
            {/* Hero Section */}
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
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Profil Sekolah</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Mengenal lebih dekat SMK Al-Mujtama', lembaga pendidikan yang memadukan nilai pesantren dan teknologi modern.
                    </p>
                </div>
            </section>

            {/* Visi & Misi */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-sm font-black text-yellow-600 uppercase tracking-[0.3em] mb-4">
                                Visi &amp; Misi
                            </h2>
                            <h3 className="text-3xl font-black text-green-950 mb-6">
                                Arah dan Tujuan Kami
                            </h3>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                SMK Al-Mujtama' berkomitmen untuk mencetak generasi yang tidak hanya unggul dalam bidang teknologi dan kejuruan, tetapi juga memiliki pondasi akhlak yang kokoh berdasarkan nilai-nilai Islam.
                            </p>
                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="size-8 rounded-full bg-green-100 flex items-center justify-center text-green-900 shrink-0">
                                        <Check className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-green-950">Visi</h4>
                                        <p className="text-slate-600 text-sm">
                                            Mewujudkan sumber daya manusia beriman dan bertaqwa, beretos kerja tinggi, dan berkemandirian melalui pendidikan berbasis pondok pesantren yang berakar pada masyarakat madani.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="size-8 rounded-full bg-green-100 flex items-center justify-center text-green-900 shrink-0">
                                        <Check className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-green-950">Misi</h4>
                                        <p className="text-slate-600 text-sm">
                                            1. Mensinergikan potensi pondok pesantren dengan stake-holder sehingga memiliki dukungan yang maksimal terhadap pembentukan SDM yang berkualitas;
                                        </p>
                                        <p className="text-slate-600 text-sm">
                                            2. Membekali siswa dengan keterampilan kecakapan hidup (lifeskill) yang dilandasi moralitas dan kejujuran yang tinggi;
                                        </p>
                                        <p className="text-slate-600 text-sm">
                                            3. Menguatkan pola manajerial sekolah yang berbasis pada keterampilan, inovatif dan kreatif, guna mempercepat peningkatan mutu.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute -inset-4 bg-linear-to-br from-green-900 to-yellow-500 opacity-20 rounded-lg blur-2xl group-hover:opacity-30 transition-opacity" />
                            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white aspect-video bg-slate-200">
                                <iframe
                                    className="absolute inset-0 w-full h-full"
                                    src="https://www.youtube.com/embed/y42Kxd_yPEs?si=YfIh6iFc4a4cVOGs"
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Keunggulan Kami */}
            <section className="py-20 bg-slate-50 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-sm font-black text-yellow-600 uppercase tracking-[0.3em] mb-4">
                            Keunggulan Kami
                        </h2>
                        <h3 className="text-3xl md:text-4xl font-black text-green-950 mb-6">
                            Pendidikan Berkualitas untuk Generasi Masa Depan
                        </h3>
                        <p className="text-slate-600 text-lg">
                            Kami memadukan nilai-nilai luhur pesantren dengan kemajuan teknologi modern untuk menciptakan lingkungan belajar yang inspiratif.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="group p-10 rounded-lg bg-white border border-slate-100 hover:border-green-200 transition-all duration-500 hover:shadow-2xl">
                            <div className="size-16 rounded-lg bg-green-900 flex items-center justify-center mb-8 text-white shadow-lg shadow-green-900/20 group-hover:scale-110 transition-transform">
                                <BookOpen className="w-8 h-8" />
                            </div>
                            <h4 className="text-2xl font-bold text-green-950 mb-4">Kurikulum Terintegrasi</h4>
                            <p className="text-slate-600 leading-relaxed">
                                Perpaduan kurikulum nasional dan kurikulum pesantren yang membentuk kecerdasan intelektual dan spiritual.
                            </p>
                        </div>

                        <div className="group p-10 rounded-lg bg-white border border-slate-100 hover:border-green-200 transition-all duration-500 hover:shadow-2xl">
                            <div className="size-16 rounded-lg bg-yellow-500 flex items-center justify-center mb-8 text-white shadow-lg shadow-yellow-500/20 group-hover:scale-110 transition-transform">
                                <Users className="w-8 h-8" />
                            </div>
                            <h4 className="text-2xl font-bold text-green-950 mb-4">Pengajar Berdedikasi</h4>
                            <p className="text-slate-600 leading-relaxed">
                                Tenaga pendidik profesional yang tidak hanya mengajar, tetapi juga menjadi mentor dan teladan bagi siswa.
                            </p>
                        </div>

                        <div className="group p-10 rounded-lg bg-white border border-slate-100 hover:border-green-200 transition-all duration-500 hover:shadow-2xl">
                            <div className="size-16 rounded-lg bg-green-700 flex items-center justify-center mb-8 text-white shadow-lg shadow-green-700/20 group-hover:scale-110 transition-transform">
                                <Laptop className="w-8 h-8" />
                            </div>
                            <h4 className="text-2xl font-bold text-green-950 mb-4">Fasilitas Modern</h4>
                            <p className="text-slate-600 leading-relaxed">
                                Laboratorium komputer, workshop, dan area olahraga yang lengkap untuk mendukung proses eksplorasi siswa.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Keahlian */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-sm font-black text-yellow-600 uppercase tracking-[0.3em] mb-4">
                            Program Keahlian
                        </h2>
                        <h3 className="text-3xl font-black text-green-950 mb-6">Pilihan Masa Depanmu</h3>
                        <p className="text-slate-600 text-lg">
                            Kami menyediakan program keahlian yang relevan dengan kebutuhan industri saat ini.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-lg border border-slate-100 hover:border-green-200 transition-all bg-slate-50 flex gap-6">
                            <div className="size-14 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                <Code className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-green-950 mb-2">
                                    Pengembangan Perangkat Lunak &amp; Gim (PPLG)
                                </h4>
                                <p className="text-slate-600 text-sm">
                                    Mempelajari pemrograman web, mobile, desktop, serta pembuatan game interaktif.
                                </p>
                            </div>
                        </div>

                        <div className="p-8 rounded-lg border border-slate-100 hover:border-green-200 transition-all bg-slate-50 flex gap-6">
                            <div className="size-14 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                <Scissors className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-green-950 mb-2">
                                    Desain dan Produksi Busana (DPB)
                                </h4>
                                <p className="text-slate-600 text-sm">
                                    Mempelajari desain busana, teknik menjahit modern, pola busana, dan kewirausahaan fashion.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
