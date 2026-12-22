import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Award, BookOpen, ShieldCheck } from 'lucide-react';
import FlashToastListener from '../components/FlashToastListener';

const GEOMETRIC_PATTERN_BG =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%23e8d093' stroke-opacity='.16' stroke-width='1'%3E%3Crect x='14' y='14' width='44' height='44'/%3E%3Crect x='14' y='14' width='44' height='44' transform='rotate(45 36 36)'/%3E%3Ccircle cx='36' cy='36' r='6'/%3E%3C/g%3E%3C/svg%3E\")";

export default function AuthLayout({ title = 'Masuk', children }) {
    const { appSettings, currentYear } = usePage().props;
    const academicYear = appSettings?.academic_year || '2026/2027';

    return (
        <div className="font-[family-name:var(--font-landing)] min-h-screen bg-[#faf6ec] text-[#10281f] antialiased">
            <Head title={`${title} — PPDB SMK Al-Mujtama'`} />
            <FlashToastListener />

            <main className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] min-h-screen">
                {/* ===== Panel Hero (Kiri) — seragam dengan project auth ===== */}
                <section
                    aria-label="Sambutan"
                    className="relative overflow-hidden min-w-0 text-white isolate flex flex-col justify-between px-5 pt-5 pb-24 lg:p-10 xl:p-14"
                    style={{
                        background:
                            'radial-gradient(120% 80% at 80% 0%, rgba(217, 184, 99, 0.22), transparent 55%), radial-gradient(90% 70% at 0% 100%, rgba(21, 132, 102, 0.55), transparent 60%), linear-gradient(160deg, #0f6650 0%, #073d30 55%, #052e24 100%)',
                    }}
                >
                    {/* Pola geometris bintang 8 */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 opacity-90"
                        style={{
                            backgroundImage: GEOMETRIC_PATTERN_BG,
                            WebkitMaskImage:
                                'linear-gradient(180deg, #000 0%, rgba(0,0,0,.55) 60%, rgba(0,0,0,.2) 100%)',
                            maskImage:
                                'linear-gradient(180deg, #000 0%, rgba(0,0,0,.55) 60%, rgba(0,0,0,.2) 100%)',
                        }}
                    />

                    {/* Bulan sabit */}
                    <svg
                        viewBox="0 0 100 100"
                        aria-hidden="true"
                        className="absolute top-4 right-5 lg:top-[4.5%] lg:right-[7%] w-16 lg:w-28 -z-10 drop-shadow-[0_0_24px_rgba(232,208,147,0.55)]"
                    >
                        <defs>
                            <linearGradient id="ppdb-gm" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0" stopColor="#f8efd6" />
                                <stop offset="1" stopColor="#c9a24a" />
                            </linearGradient>
                            <mask id="ppdb-cut">
                                <rect width="100" height="100" fill="#fff" />
                                <circle cx="62" cy="42" r="34" fill="#000" />
                            </mask>
                        </defs>
                        <circle cx="46" cy="52" r="38" fill="url(#ppdb-gm)" mask="url(#ppdb-cut)" />
                        <path
                            d="M78 22l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7-5.9-3.7-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5z"
                            fill="#f8efd6"
                        />
                    </svg>

                    {/* Bintang */}
                    <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none">
                        <span className="absolute top-[14%] left-[12%] size-1 rounded-full bg-[#e8d093] opacity-70 animate-pulse" />
                        <span className="absolute top-[26%] left-[44%] size-[3px] rounded-full bg-[#e8d093] opacity-60 animate-pulse" />
                        <span className="absolute top-[8%] left-[62%] size-1 rounded-full bg-[#e8d093] opacity-75 animate-pulse" />
                        <span className="absolute top-[34%] left-[80%] size-[3px] rounded-full bg-[#e8d093] opacity-60 animate-pulse" />
                        <span className="absolute top-[20%] left-[28%] size-[2px] rounded-full bg-[#e8d093] opacity-50 animate-pulse" />
                    </div>

                    {/* Siluet masjid */}
                    <svg
                        viewBox="0 0 600 220"
                        preserveAspectRatio="xMidYMax meet"
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-px -z-10 w-full h-auto max-h-36 lg:max-h-none opacity-90 lg:opacity-100 block"
                    >
                        <defs>
                            <linearGradient id="ppdb-sk" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor="#04261d" stopOpacity=".92" />
                                <stop offset="1" stopColor="#031a14" />
                            </linearGradient>
                        </defs>
                        <g fill="url(#ppdb-sk)">
                            <rect x="0" y="192" width="600" height="28" />
                            <rect x="176" y="132" width="248" height="62" />
                            <path d="M196 132a104 84 0 0 1 208 0z" />
                            <rect x="298.5" y="30" width="3" height="26" />
                            <rect x="112" y="78" width="28" height="116" />
                            <path d="M108 78q18-44 36 0z" />
                            <rect x="124.5" y="34" width="3" height="14" />
                            <rect x="460" y="78" width="28" height="116" />
                            <path d="M456 78q18-44 36 0z" />
                            <rect x="472.5" y="34" width="3" height="14" />
                            <path d="M140 160a30 26 0 0 1 36 0v34h-36z" />
                            <path d="M424 160a30 26 0 0 1 36 0v34h-36z" />
                            <rect x="40" y="168" width="60" height="26" rx="2" />
                            <rect x="500" y="168" width="60" height="26" rx="2" />
                        </g>
                        <circle cx="300" cy="22" r="8" fill="#d9b863" />
                        <circle cx="303.5" cy="20" r="7" fill="#04261d" />
                        <g fill="#e8d093" fillOpacity=".85">
                            <path d="M290 194v-26a10 10 0 0 1 20 0v26z" fillOpacity=".55" />
                            <path d="M212 194v-22a7 7 0 0 1 14 0v22z" />
                            <path d="M252 194v-22a7 7 0 0 1 14 0v22z" />
                            <path d="M334 194v-22a7 7 0 0 1 14 0v22z" />
                            <path d="M374 194v-22a7 7 0 0 1 14 0v22z" />
                            <circle cx="126" cy="100" r="4" />
                            <circle cx="474" cy="100" r="4" />
                        </g>
                    </svg>

                    {/* Brand */}
                    <div className="flex items-center gap-3.5">
                        <span className="size-12 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br from-[#e8d093] to-[#c9a24a] shadow-[0_10px_24px_-8px_rgba(201,162,74,0.7),inset_0_1px_0_rgba(255,255,255,0.6)] p-1.5">
                            <img
                                src="/logo-amt.webp"
                                alt="Logo SMK Al-Mujtama'"
                                className="w-full h-full object-contain"
                            />
                        </span>
                        <div>
                            <div className="font-extrabold text-base leading-tight tracking-wide">
                                PPDB SMK Al-Mujtama&apos;
                            </div>
                            <div className="text-[11px] uppercase tracking-[0.08em] opacity-75">
                                Tahun Ajaran {academicYear}
                            </div>
                        </div>
                    </div>

                    {/* Hero Copy */}
                    <div className="max-w-[34rem] pt-6 pb-2 lg:pt-14 lg:pb-48">
                        <p
                            lang="ar"
                            dir="rtl"
                            className="text-2xl lg:text-[2.2rem] text-[#e8d093] leading-relaxed mb-2 lg:mb-4 text-left drop-shadow-[0_2px_18px_rgba(0,0,0,0.25)] font-serif"
                        >
                            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
                        </p>
                        <h1 className="text-[1.65rem] lg:text-[2.85rem] leading-[1.08] tracking-[-0.02em] font-extrabold">
                            Mencetak generasi <em className="not-italic text-[#e8d093]">kompeten</em> &amp; berakhlak mulia.
                        </h1>
                        <p className="hidden lg:block mt-4 text-base leading-relaxed text-white/82 max-w-[30rem]">
                            Satu pintu pendaftaran peserta didik baru SMK Al-Mujtama&apos; Pamekasan. Cepat, rapi, transparan, dan terpantau langsung.
                        </p>
                        <div className="hidden lg:flex flex-wrap gap-2 mt-6">
                            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 border border-[#e8d093]/30 backdrop-blur-md">
                                <Award className="w-3.5 h-3.5 text-[#e8d093]" />
                                Terakreditasi Unggul
                            </span>
                            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 border border-[#e8d093]/30 backdrop-blur-md">
                                <BookOpen className="w-3.5 h-3.5 text-[#e8d093]" />
                                Pendidikan Vokasi Pesantren
                            </span>
                            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 border border-[#e8d093]/30 backdrop-blur-md">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#e8d093]" />
                                Pendaftaran Aman &amp; Daring
                            </span>
                        </div>
                    </div>

                    <div className="hidden lg:block text-xs text-white/60">
                        SMK Al-Mujtama&apos; Pamekasan · Jawa Timur
                    </div>
                </section>

                {/* ===== Panel Form (Kanan) — rounded disesuaikan dengan PPDB saat ini (rounded-xl) ===== */}
                <section
                    className="relative z-10 -mt-[4.25rem] lg:mt-0 grid grid-cols-1 place-items-start lg:place-items-center px-4 pb-8 lg:p-10"
                    style={{
                        background:
                            'radial-gradient(60% 40% at 100% 0%, rgba(201, 162, 74, 0.12), transparent 70%), transparent',
                    }}
                >
                    <div className="w-full max-w-[28rem]">
                        <div className="mb-3 hidden lg:block">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5b6f66] hover:text-[#0f6650] transition-colors"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                Kembali ke Beranda
                            </Link>
                        </div>

                        {/* Card menggunakan rounded-xl agar sama dengan style PPDB saat ini */}
                        <div className="relative bg-white rounded-xl border border-[#e4e0d2] shadow-[0_30px_60px_-30px_rgba(7,61,48,0.35),0_2px_6px_rgba(7,61,48,0.05)] overflow-hidden">
                            {/* Aksen emas tipis di bagian atas kartu */}
                            <div
                                aria-hidden="true"
                                className="absolute left-8 right-8 top-0 h-[3px] rounded-b bg-gradient-to-r from-transparent via-[#d9b863] to-transparent"
                            />
                            <div className="p-6 sm:p-8">{children}</div>
                        </div>

                        <div className="mt-4 flex flex-col items-center gap-2">
                            <Link
                                href="/"
                                className="lg:hidden inline-flex items-center gap-1.5 text-xs font-bold text-[#5b6f66] hover:text-[#0f6650] transition-colors"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                Kembali ke Beranda
                            </Link>
                            <p className="text-center text-[#8b9890] text-xs font-medium">
                                &copy; {currentYear || 2026} PPDB SMK Al-Mujtama&apos; · Tahun Ajaran {academicYear}
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
