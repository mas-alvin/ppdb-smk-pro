import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
    ArrowRight,
    Award,
    BookOpen,
    Camera,
    CheckCircle2,
    ChevronRight,
    Clock,
    Heart,
    Laptop,
    Mail,
    MapPin,
    Phone,
    PlaySquare,
    Users,
    X,
    XCircle,
} from 'lucide-react';
import FlashToastListener from '../components/FlashToastListener';
import PublicNavbar from '../components/PublicNavbar';

const DEFAULT_JURUSAN = [
    'Pengembangan Perangkat Lunak & Gim (PPLG)',
    'Desain dan Produksi Busana (DPB)',
    'Teknik Komputer dan Jaringan',
    'Akuntansi dan Keuangan',
];

const FEATURED_MAJORS = [
    {
        badge: 'Unggulan',
        title: 'Pengembangan Perangkat Lunak & Gim (PPLG)',
        desc: 'Kuasai dunia teknologi melalui pengembangan aplikasi web, mobile, dan sistem cerdas masa depan.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop',
    },
    {
        badge: 'Kreatif',
        title: 'Desain dan Produksi Busana (DPB)',
        desc: 'Eksplorasi kreativitas dalam desain busana, teknik menjahit modern, dan kewirausahaan fashion.',
        image: 'https://smkn2magetan.sch.id/wp-content/uploads/2023/05/IMG_76661-scaled.jpg',
    },
];

export default function Welcome({ jurusans = [], activeWave = null }) {
    const { auth, appSettings, currentYear } = usePage().props;
    const isLoggedIn = Boolean(auth?.user);
    const panelHref = auth?.user?.role === 'admin' ? '/admin/dashboard' : '/dashboard';
    const panelLabel = auth?.user?.role === 'admin' ? 'KEMBALI KE PANEL ADMIN' : 'BUKA PORTAL SISWA';

    const [statusQuery, setStatusQuery] = useState('');
    const [checking, setChecking] = useState(false);
    const [statusResult, setStatusResult] = useState(null);

    const academicYear = appSettings?.academic_year || '2026/2027';
    const schoolAddress =
        appSettings?.school_address ||
        'Jl. Raya Pegantenan No.KM. 09, Tengracak, Plakpak, Kec. Pegantenan, Kabupaten Pamekasan, Jawa Timur 69361';

    const jurusanList =
        jurusans.length > 0 ? jurusans.map((j) => j.nama_jurusan) : DEFAULT_JURUSAN;

    const handleCheckStatus = async (e) => {
        e.preventDefault();
        if (!statusQuery.trim()) {
            toast.warning('Masukkan nomor pendaftaran atau NISN terlebih dahulu.');
            return;
        }

        setChecking(true);
        setStatusResult(null);

        try {
            const response = await axios.post('/cek-status', { query: statusQuery.trim() });
            setStatusResult(response.data.registration);
            toast.success('Data pendaftaran ditemukan!');
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                'Data pendaftaran tidak ditemukan. Periksa kembali nomor pendaftaran atau NISN.';
            toast.error(message);
        } finally {
            setChecking(false);
        }
    };

    return (
        <div className="font-[family-name:var(--font-landing)] min-h-screen bg-white text-slate-800 overflow-x-hidden">
            <Head title="PPDB SMK Al-Mujtama' | Penerimaan Peserta Didik Baru" />
            <FlashToastListener />

            <PublicNavbar />

            {/* HERO + CEK STATUS + JALUR (Scrollable Green Background) */}
            <div
                className="text-white bg-green-900 bg-cover bg-center pb-12 sm:pb-16"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                {/* HERO */}
                <section
                    id="beranda"
                    className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 sm:pb-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center"
                >
                    <div className="text-center md:text-left">
                        <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-[11px] sm:text-xs font-bold mb-4">
                            <Award className="w-4 h-4 text-yellow-400 shrink-0" />
                            <span>#SiapBerprestasi · #MasaDepanCerah · Grade A+</span>
                        </div>

                        <h1 className="tracking-tight">
                            <span className="block text-base sm:text-xl lg:text-2xl font-bold text-emerald-100 leading-snug">
                                PPDB Penerimaan Peserta Didik Baru
                            </span>
                            <span className="block text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-yellow-300 leading-tight mt-0.5">
                                SMK Al-Mujtama'
                            </span>
                        </h1>
                        <h2 className="mt-1.5 text-sm sm:text-base lg:text-lg font-bold text-white/90">
                            Tahun Ajaran {academicYear}
                        </h2>
                        <p className="mt-4 text-sm sm:text-base text-emerald-50 leading-relaxed max-w-lg mx-auto md:mx-0">
                            SMK AL-MUJTAMA' Pamekasan menghadirkan pendidikan vokasi berbasis nilai pesantren. Kami mencetak lulusan siap kerja, kompetitif, dan berkarakter mulia di era digital.
                        </p>

                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4">
                            <Link
                                href={isLoggedIn ? panelHref : '/register'}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-extrabold px-6 py-3 rounded-md shadow-lg shadow-green-950/30 transition"
                            >
                                {isLoggedIn ? panelLabel : 'DAFTAR SEKARANG'} <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link
                                href="/profile"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold px-6 py-3 rounded-md transition"
                            >
                                PROFIL SEKOLAH
                            </Link>
                        </div>

                        {/* Stats Summary */}
                        <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-3 sm:gap-6 border-t border-white/20 pt-6 max-w-lg mx-auto md:mx-0">
                            <div>
                                <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                                    1.5K+
                                </p>
                                <p className="text-[10px] sm:text-xs text-emerald-100 font-semibold uppercase tracking-wider mt-1">
                                    Siswa Aktif
                                </p>
                            </div>
                            <div>
                                <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                                    120+
                                </p>
                                <p className="text-[10px] sm:text-xs text-emerald-100 font-semibold uppercase tracking-wider mt-1">
                                    Tenaga Ahli
                                </p>
                            </div>
                            <div>
                                <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                                    45+
                                </p>
                                <p className="text-[10px] sm:text-xs text-emerald-100 font-semibold uppercase tracking-wider mt-1">
                                    Fasilitas Modern
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex justify-center order-first md:order-last">
                        <img
                            src="/images/student-banner.png"
                            alt="Siswa SMK Al-Mujtama'"
                            className="relative w-full max-w-[260px] sm:max-w-sm md:max-w-md drop-shadow-2xl mx-auto"
                        />
                    </div>
                </section>

                {/* CEK STATUS (kotak hijau) + JALUR */}
                <section id="daftar" className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="bg-lime-cta rounded-lg p-5 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 sm:gap-6 items-center text-slate-900 shadow-xl">
                        <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold text-green-950 leading-snug text-center md:text-left">
                            Cek status pendaftaranmu di sini
                        </h3>
                        <form className="flex flex-col sm:flex-row gap-3 min-w-0" onSubmit={handleCheckStatus}>
                            <input
                                type="text"
                                value={statusQuery}
                                onChange={(e) => setStatusQuery(e.target.value)}
                                placeholder="Masukkan nomor pendaftaran / NISN"
                                className="flex-1 min-w-0 rounded-md border border-green-700/30 bg-white px-4 py-3 text-sm sm:text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-800"
                            />
                            <button
                                type="submit"
                                disabled={checking}
                                className="w-full sm:w-auto bg-green-900 hover:bg-green-950 text-white font-bold px-6 py-3 rounded-md transition disabled:opacity-60 cursor-pointer shadow-md shrink-0"
                            >
                                {checking ? 'Mengecek...' : 'Cek Status'}
                            </button>
                        </form>
                    </div>

                    {/* Hasil Cek Status */}
                    {statusResult && (
                        <div className="mt-4 bg-white text-slate-800 rounded-lg p-4 sm:p-5 shadow-xl border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-3 min-w-0">
                                <div
                                    className={`p-2 rounded-lg shrink-0 ${
                                        statusResult.status === 'verified'
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : statusResult.status === 'rejected'
                                              ? 'bg-red-100 text-red-700'
                                              : 'bg-amber-100 text-amber-700'
                                    }`}
                                >
                                    {statusResult.status === 'verified' ? (
                                        <CheckCircle2 className="w-6 h-6" />
                                    ) : statusResult.status === 'rejected' ? (
                                        <XCircle className="w-6 h-6" />
                                    ) : (
                                        <Clock className="w-6 h-6" />
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                        {statusResult.reg_number} · NISN {statusResult.nisn}
                                    </p>
                                    <p className="text-base font-extrabold text-slate-900 break-words">
                                        {statusResult.nama_lengkap}
                                    </p>
                                    <p className="text-sm text-slate-600">
                                        Jurusan:{' '}
                                        <span className="font-semibold">{statusResult.jurusan}</span> (
                                        {statusResult.wave})
                                    </p>
                                    <p className="text-xs font-bold mt-1 text-green-800">
                                        Status: {statusResult.status_label}
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setStatusResult(null)}
                                className="self-end sm:self-center text-slate-400 hover:text-slate-600 p-1"
                                aria-label="Tutup hasil"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    )}

                    {/* Jalur */}
                    <div id="jalur" className="mt-6 flex flex-wrap justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-bold">
                        <span className="bg-white/15 border border-white/30 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2">
                            Jalur Prestasi
                        </span>
                        <span className="bg-white/15 border border-white/30 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2">
                            Jalur Reguler
                        </span>
                        <span className="bg-white/15 border border-white/30 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2">
                            Jalur Afirmasi
                        </span>
                        <span className="bg-white/15 border border-white/30 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2">
                            Jalur Undangan
                        </span>
                    </div>
                </section>
            </div>

            {/* BAGIAN BAWAH: BACKGROUND PUTIH BERSIH + DOMINAN HIJAU */}
            <div className="bg-white">
                {/* KARTU INFO */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <article
                        id="jurusan"
                        className="bg-white text-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-100"
                    >
                        <div className="bg-gradient-to-r from-green-700 to-emerald-500 text-white text-center py-4">
                            <h4 className="text-xl sm:text-2xl font-extrabold">Jurusan</h4>
                        </div>
                        <ul className="p-5 sm:p-6 space-y-3 text-sm text-slate-700">
                            {jurusanList.map((name, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                    <span className="text-green-700 font-bold">•</span>
                                    <span>{name}</span>
                                </li>
                            ))}
                        </ul>
                    </article>

                    <article className="bg-white text-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-100">
                        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-center py-4">
                            <h4 className="text-xl sm:text-2xl font-extrabold">Beasiswa</h4>
                        </div>
                        <p className="p-5 sm:p-6 text-sm leading-relaxed text-slate-600">
                            Tersedia program beasiswa dan keringanan biaya bagi calon siswa berprestasi
                            dan siswa dari keluarga kurang mampu. Informasi selengkapnya dapat ditanyakan
                            langsung ke panitia PPDB.
                        </p>
                    </article>

                    <article
                        id="alur"
                        className="bg-white text-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-100 sm:col-span-2 lg:col-span-1"
                    >
                        <div className="bg-gradient-to-r from-green-800 to-green-950 text-white text-center py-4">
                            <h4 className="text-xl sm:text-2xl font-extrabold">Alur Pendaftaran</h4>
                        </div>
                        <ol className="p-5 sm:p-6 space-y-3 text-sm text-slate-700 list-decimal list-inside">
                            <li>Isi formulir pendaftaran online</li>
                            <li>Unggah berkas persyaratan</li>
                            <li>Ikuti seleksi / tes sesuai jalur</li>
                            <li>Pengumuman hasil seleksi</li>
                            <li>Daftar ulang di sekolah</li>
                        </ol>
                    </article>
                </section>

                {/* KEUNGGULAN KAMI */}
                <section id="keunggulan" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
                    <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-green-700 mb-2">
                            Keunggulan Kami
                        </p>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-950 leading-tight">
                            Pendidikan Berkualitas untuk Generasi Masa Depan
                        </h3>
                        <p className="mt-3 text-sm sm:text-base text-slate-600">
                            Kami memadukan nilai-nilai luhur pesantren dengan kemajuan teknologi modern untuk menciptakan lingkungan belajar yang inspiratif.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white text-slate-800 rounded-lg p-6 sm:p-7 shadow-lg border border-slate-100 hover:border-green-200 transition">
                            <div className="w-12 h-12 rounded-lg bg-green-900 text-white flex items-center justify-center mb-5 shadow-md shadow-green-900/20">
                                <BookOpen className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                Kurikulum Terintegrasi
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Perpaduan kurikulum nasional dan kurikulum pesantren yang membentuk kecerdasan intelektual dan spiritual.
                            </p>
                        </div>

                        <div className="bg-white text-slate-800 rounded-lg p-6 sm:p-7 shadow-lg border border-slate-100 hover:border-green-200 transition">
                            <div className="w-12 h-12 rounded-lg bg-emerald-600 text-white flex items-center justify-center mb-5 shadow-md shadow-emerald-600/20">
                                <Users className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                Pengajar Berdedikasi
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Tenaga pendidik profesional yang tidak hanya mengajar, tetapi juga menjadi mentor dan teladan bagi siswa.
                            </p>
                        </div>

                        <div className="bg-white text-slate-800 rounded-lg p-6 sm:p-7 shadow-lg border border-slate-100 hover:border-green-200 transition sm:col-span-2 lg:col-span-1">
                            <div className="w-12 h-12 rounded-lg bg-yellow-500 text-green-950 flex items-center justify-center mb-5 shadow-md shadow-yellow-500/20">
                                <Laptop className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                Fasilitas Modern
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Laboratorium komputer, workshop, dan area olahraga yang lengkap untuk mendukung proses eksplorasi siswa.
                            </p>
                        </div>
                    </div>
                </section>

                {/* PROGRAM KEAHLIAN UNGGULAN */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-green-700 mb-2">
                                Program Keahlian
                            </p>
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-950">
                                Pilih Jalur Kesuksesanmu
                            </h3>
                        </div>
                        <Link
                            href="/profile"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-green-800 hover:text-green-600"
                        >
                            Selengkapnya tentang profil sekolah <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {FEATURED_MAJORS.map((major) => (
                            <article
                                key={major.title}
                                className="group bg-white text-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-100 hover:border-green-200 transition flex flex-col"
                            >
                                <div className="relative h-48 sm:h-56 overflow-hidden">
                                    <img
                                        src={major.image}
                                        alt={major.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent" />
                                    <span className="absolute bottom-4 left-4 px-3 py-1 rounded bg-yellow-400 text-green-950 text-[11px] font-extrabold uppercase tracking-wider">
                                        {major.badge}
                                    </span>
                                </div>
                                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-lg sm:text-xl font-extrabold text-green-950 mb-2">
                                            {major.title}
                                        </h4>
                                        <p className="text-sm text-slate-600 leading-relaxed mb-5">
                                            {major.desc}
                                        </p>
                                    </div>
                                    <Link
                                        href="/register"
                                        className="inline-flex items-center gap-1.5 text-sm font-extrabold text-green-800 hover:text-emerald-600 transition-colors"
                                    >
                                        Daftar ke jurusan ini <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* CTA SECTION */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                    <div className="bg-gradient-to-br from-green-900 to-emerald-800 text-white rounded-lg p-6 sm:p-8 md:p-12 text-center shadow-xl">
                        <h3 className="text-xl sm:text-2xl md:text-4xl font-extrabold leading-tight">
                            Siap Menjadi Bagian dari Keluarga Besar Kami?
                        </h3>
                        <p className="mt-3 text-emerald-100 max-w-2xl mx-auto text-sm sm:text-base">
                            Jangan lewatkan kesempatan untuk mendapatkan pendidikan terbaik. Proses pendaftaran mudah dan cepat melalui sistem online kami.
                        </p>
                        <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                            <Link
                                href="/register"
                                className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-yellow-400 hover:bg-yellow-300 text-green-950 font-extrabold transition shadow-lg"
                            >
                                Daftar Sekarang
                            </Link>
                            <Link
                                href="/kontak"
                                className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-white/15 hover:bg-white/25 border border-white/30 text-white font-extrabold transition"
                            >
                                Hubungi Kami
                            </Link>
                        </div>
                    </div>
                </section>

                {/* MAP & KONTAK SECTION */}
                <section id="kontak" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
                    <div className="bg-white text-slate-800 rounded-lg p-5 sm:p-6 md:p-10 shadow-lg border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
                        <div className="min-w-0">
                            <p className="text-xs font-extrabold text-green-700 uppercase tracking-[0.25em] mb-2">
                                Lokasi &amp; Kontak
                            </p>
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-green-950 mb-6">
                                Kunjungi Sekolah Kami
                            </h3>

                            <div className="space-y-5 sm:space-y-6">
                                <div className="flex gap-3.5 sm:gap-4">
                                    <div className="size-11 sm:size-12 rounded-lg bg-green-900/10 text-green-900 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-extrabold text-green-950">Alamat Utama</h4>
                                        <p className="text-sm text-slate-600 mt-0.5 break-words">
                                            {schoolAddress}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3.5 sm:gap-4">
                                    <div className="size-11 sm:size-12 rounded-lg bg-green-900/10 text-green-900 flex items-center justify-center shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-extrabold text-green-950">
                                            Telepon &amp; WhatsApp
                                        </h4>
                                        <p className="text-sm text-slate-600 mt-0.5">
                                            (0324) 322551 /{' '}
                                            <a
                                                href="https://wa.me/6287811156664"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-green-800 font-bold hover:underline"
                                            >
                                                0878-1115-6664
                                            </a>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3.5 sm:gap-4">
                                    <div className="size-11 sm:size-12 rounded-lg bg-green-900/10 text-green-900 flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-extrabold text-green-950">Email Resmi</h4>
                                        <p className="text-sm text-slate-600 mt-0.5 break-all">
                                            smkalmujtama@gmail.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-lg overflow-hidden shadow-lg border border-slate-200 h-64 sm:h-80 lg:h-[360px]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d989.8239220694884!2d113.47735938333!3d-7.091683052537438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd9d41a55555555%3A0x742aae086b15ec3f!2sPondok%20Pesantren%20Al%20-%20Mujtama&#39;!5e0!3m2!1sid!2sid!4v1779071442995!5m2!1sid!2sid"
                                width="600"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-full"
                                title="Lokasi SMK Al-Mujtama'"
                            />
                        </div>
                    </div>
                </section>
            </div>

            {/* FOOTER */}
            <footer className="bg-green-950 text-white border-t border-green-900">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
                    <div className="sm:col-span-2">
                        <div className="flex items-center gap-2.5 mb-3">
                            <img src="/logo-amt.webp" alt="Logo" className="h-10 w-auto" />
                            <p className="font-extrabold text-base">
                                PPDB SMK AL-MUJTAMA' PAMEKASAN
                            </p>
                        </div>
                        <p className="text-emerald-100/80 max-w-md leading-relaxed">
                            SMK AL-MUJTAMA' Pamekasan berkomitmen untuk mencetak generasi yang cerdas secara intelektual dan memiliki kedalaman spiritual yang kuat.
                        </p>
                        <div className="flex gap-3 mt-4">
                            <a
                                href="https://www.tiktok.com/@smkalmujtama?is_from_webapp=1&sender_device=pc"
                                target="_blank"
                                rel="noreferrer"
                                className="size-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-green-950 transition text-xs font-extrabold"
                            >
                                TT
                            </a>
                            <a
                                href="https://www.instagram.com/smk_almujtama?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="size-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-green-950 transition"
                            >
                                <Camera className="w-4 h-4" />
                            </a>
                            <a
                                href="https://youtube.com/@smkalmujtama?si=Vk7bjSLToNdefgua"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="YouTube"
                                className="size-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-green-950 transition"
                            >
                                <PlaySquare className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <p className="font-extrabold text-base text-yellow-400 mb-3">Navigasi</p>
                        <ul className="space-y-2 text-emerald-100/80">
                            <li>
                                <Link href="/profile" className="hover:text-white transition">
                                    Profile Sekolah
                                </Link>
                            </li>
                            <li>
                                <Link href="/informasi" className="hover:text-white transition">
                                    Informasi PPDB
                                </Link>
                            </li>
                            <li>
                                <Link href="/brosur" className="hover:text-white transition">
                                    Brosur Pendaftaran
                                </Link>
                            </li>
                            <li>
                                <Link href="/kontak" className="hover:text-white transition">
                                    Kontak Panitia
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-extrabold text-base text-yellow-400 mb-3">Jadwal</p>
                        {activeWave ? (
                            <>
                                <p className="text-emerald-100/80">
                                    Pendaftaran ({activeWave.name}): {activeWave.start_date_formatted} s.d.{' '}
                                    {activeWave.end_date_formatted}
                                </p>
                                <p className="text-emerald-100/80 mt-1">
                                    Pengumuman: Sesuai jadwal gelombang
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="text-emerald-100/80">
                                    Pendaftaran: Lihat halaman Informasi
                                </p>
                                <p className="text-emerald-100/80 mt-1">
                                    Pengumuman: Diumumkan melalui portal
                                </p>
                            </>
                        )}
                    </div>
                </div>
                <div className="border-t border-white/10 py-5 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-emerald-100/60 text-center">
                    <p>© {currentYear || 2026} PPDB SMK Al-Mujtama' Pamekasan. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> by Alfiansyah
                    </p>
                </div>
            </footer>
        </div>
    );
}
