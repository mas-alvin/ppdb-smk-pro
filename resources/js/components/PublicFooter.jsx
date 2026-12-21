import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, CalendarClock, Heart, Mail, MapPin, Phone } from 'lucide-react';

function TikTokIcon({ className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            {/* Cyan offset layer */}
            <path
                d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
                fill="#25F4EE"
                transform="translate(-0.7 -0.45)"
            />
            {/* Magenta offset layer */}
            <path
                d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
                fill="#FE2C55"
                transform="translate(0.7 0.45)"
            />
            {/* Primary white note */}
            <path
                d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"
                fill="#FFFFFF"
            />
        </svg>
    );
}

function InstagramIcon({ className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <defs>
                <radialGradient id="ppdb-ig-grad" cx="30%" cy="107%" r="150%">
                    <stop offset="0%" stopColor="#FDF497" />
                    <stop offset="5%" stopColor="#FDF497" />
                    <stop offset="45%" stopColor="#FD5949" />
                    <stop offset="60%" stopColor="#D6249F" />
                    <stop offset="90%" stopColor="#285AEB" />
                </radialGradient>
            </defs>
            <rect x="2" y="2" width="20" height="20" rx="5.6" fill="url(#ppdb-ig-grad)" />
            <rect
                x="5.3"
                y="5.3"
                width="13.4"
                height="13.4"
                rx="3.7"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.65"
            />
            <circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFFFFF" strokeWidth="1.65" />
            <circle cx="15.85" cy="8.15" r="0.95" fill="#FFFFFF" />
        </svg>
    );
}

function YouTubeIcon({ className = 'w-5 h-5' }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z"
                fill="#FF0000"
            />
            <polygon points="9.75,8.7 15.5,12 9.75,15.3" fill="#FFFFFF" />
        </svg>
    );
}

export default function PublicFooter({ activeWave = null }) {
    const { auth, appSettings, currentYear } = usePage().props;
    const isLoggedIn = Boolean(auth?.user);
    const panelHref = auth?.user?.role === 'admin' ? '/admin/dashboard' : '/dashboard';
    const panelLabel = auth?.user?.role === 'admin' ? 'Panel Admin' : 'Portal Siswa';
    const academicYear = appSettings?.academic_year || '2026/2027';

    return (
        <footer className="relative overflow-hidden bg-[#042419] text-white pb-24 lg:pb-0">
            {/* Subtle top accent gradient line */}
            <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-emerald-500 via-yellow-400 to-emerald-400"
            />

            {/* Soft ambient glow orbs */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-yellow-400/10 blur-3xl"
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14 pb-8">

                {/* Main Footer Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 text-sm">
                    {/* Brand & Socials */}
                    <div className="sm:col-span-2 lg:col-span-5">
                        <div className="flex items-center gap-3 mb-4">
                            <img
                                src="/logo-amt.webp"
                                alt="Logo SMK Al-Mujtama'"
                                className="h-11 w-auto drop-shadow"
                            />
                            <div>
                                <p className="font-extrabold text-base tracking-tight text-white">
                                    SMK AL-MUJTAMA&apos;
                                </p>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-yellow-300/90">
                                    PPDB Pamekasan · Jawa Timur
                                </p>
                            </div>
                        </div>

                        <p className="text-emerald-100/75 max-w-md leading-relaxed">
                            Pendidikan vokasi berbasis nilai pesantren yang mencetak lulusan cerdas secara intelektual, terampil di dunia industri, dan berakhlak mulia.
                        </p>

                        {/* Official SVG Social Media Icons */}
                        <div className="mt-6">
                            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-200/70 mb-3">
                                Ikuti Kanal Resmi
                            </p>
                            <div className="flex items-center gap-3">
                                <a
                                    href="https://www.tiktok.com/@smkalmujtama?is_from_webapp=1&sender_device=pc"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="TikTok SMK Al-Mujtama'"
                                    title="TikTok"
                                    className="group size-10 rounded-xl bg-black/70 border border-white/15 flex items-center justify-center hover:scale-110 hover:border-white/40 hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-200"
                                >
                                    <TikTokIcon className="w-5 h-5" />
                                </a>
                                <a
                                    href="https://www.instagram.com/smk_almujtama?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram SMK Al-Mujtama'"
                                    title="Instagram"
                                    className="group size-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center hover:scale-110 hover:border-pink-400/50 hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-200"
                                >
                                    <InstagramIcon className="w-6 h-6" />
                                </a>
                                <a
                                    href="https://youtube.com/@smkalmujtama?si=Vk7bjSLToNdefgua"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="YouTube SMK Al-Mujtama'"
                                    title="YouTube"
                                    className="group size-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center hover:scale-110 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-200"
                                >
                                    <YouTubeIcon className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Navigasi */}
                    <div className="lg:col-span-2">
                        <p className="font-extrabold text-sm uppercase tracking-wider text-yellow-400 mb-4">
                            Navigasi
                        </p>
                        <ul className="space-y-2.5 text-emerald-100/80">
                            {[
                                { label: 'Beranda', href: '/' },
                                { label: 'Profile Sekolah', href: '/profile' },
                                { label: 'Informasi PPDB', href: '/informasi' },
                                { label: 'Brosur Pendaftaran', href: '/brosur' },
                                { label: 'Kontak Panitia', href: '/kontak' },
                            ].map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center gap-1.5 hover:text-yellow-300 hover:translate-x-0.5 transition-all"
                                    >
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Portal & Jadwal */}
                    <div className="lg:col-span-2">
                        <p className="font-extrabold text-sm uppercase tracking-wider text-yellow-400 mb-4">
                            Portal PPDB
                        </p>
                        <ul className="space-y-2.5 text-emerald-100/80">
                            {isLoggedIn ? (
                                <li>
                                    <Link
                                        href={panelHref}
                                        className="font-semibold text-white hover:text-yellow-300 transition"
                                    >
                                        Buka {panelLabel}
                                    </Link>
                                </li>
                            ) : (
                                <>
                                    <li>
                                        <Link href="/login" className="hover:text-yellow-300 transition">
                                            Masuk Akun
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/register" className="hover:text-yellow-300 transition">
                                            Daftar Akun Baru
                                        </Link>
                                    </li>
                                </>
                            )}
                            <li className="pt-2">
                                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-1">
                                        <CalendarClock className="w-3.5 h-3.5" />
                                        <span>Jadwal Aktif</span>
                                    </div>
                                    {activeWave ? (
                                        <p className="text-xs text-emerald-50/90 leading-relaxed">
                                            <span className="font-bold text-white">{activeWave.name}</span>
                                            <br />
                                            {activeWave.start_date_formatted} s.d. {activeWave.end_date_formatted}
                                        </p>
                                    ) : (
                                        <p className="text-xs text-emerald-100/75 leading-relaxed">
                                            Cek detail gelombang terbaru pada halaman{' '}
                                            <Link href="/informasi" className="text-yellow-300 hover:underline">
                                                Informasi
                                            </Link>
                                            .
                                        </p>
                                    )}
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Kontak Singkat */}
                    <div className="lg:col-span-3">
                        <p className="font-extrabold text-sm uppercase tracking-wider text-yellow-400 mb-4">
                            Hubungi Kami
                        </p>
                        <ul className="space-y-3 text-emerald-100/80 text-xs sm:text-[13px] leading-relaxed">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                                <span>
                                    Jl. Raya Pegantenan No. KM. 09, Tengracak, Plakpak, Kec. Pegantenan, Pamekasan, Jawa Timur 69361
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
                                <a
                                    href="https://wa.me/6287811156664"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-yellow-300 transition"
                                >
                                    (0324) 322551 · 0878-1115-6664
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
                                <a
                                    href="mailto:smkalmujtama@gmail.com"
                                    className="hover:text-yellow-300 transition break-all"
                                >
                                    smkalmujtama@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright Bar */}
                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-emerald-100/60 text-center">
                    <p>© {currentYear || 2026} PPDB SMK Al-Mujtama&apos; Pamekasan. All rights reserved.</p>
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1">
                        Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> by{' '}
                        <span className="font-semibold text-emerald-100/90">Pesantren Dev</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
