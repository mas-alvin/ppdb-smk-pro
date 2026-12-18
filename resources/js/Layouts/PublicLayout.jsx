import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { Camera, Heart, PlaySquare } from 'lucide-react';
import FlashToastListener from '../components/FlashToastListener';
import PublicNavbar, { PUBLIC_MENU_ITEMS } from '../components/PublicNavbar';
import MobileBottomNav from '../components/MobileBottomNav';

export default function PublicLayout({ title = "PPDB SMK Al-Mujtama'", children }) {
    const { auth, currentYear } = usePage().props;
    const currentUrl = usePage().url;

    const isMenuActive = (href) => {
        if (href === '/') return currentUrl === '/';
        return currentUrl.startsWith(href);
    };

    return (
        <div className="font-[family-name:var(--font-landing)] bg-white text-slate-800 min-h-screen flex flex-col overflow-x-clip">
            <Head title={title} />
            <FlashToastListener />

            <PublicNavbar />

            {/* Main */}
            <main className="flex-1">{children}</main>

            {/* Footer (seragam dengan Welcome.jsx) */}
            <footer className="bg-green-950 text-white border-t border-green-900 pb-24 lg:pb-0">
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
                                <Link href="/" className="hover:text-white transition">
                                    Beranda
                                </Link>
                            </li>
                            <li>
                                <Link href="/profile" className="hover:text-white transition">
                                    Profile Sekolah
                                </Link>
                            </li>
                            <li>
                                <Link href="/kontak" className="hover:text-white transition">
                                    Kontak
                                </Link>
                            </li>
                            <li>
                                <Link href="/informasi" className="hover:text-white transition">
                                    Informasi
                                </Link>
                            </li>
                            <li>
                                <Link href="/brosur" className="hover:text-white transition">
                                    Brosur
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-extrabold text-base text-yellow-400 mb-3">Tautan Penting</p>
                        <ul className="space-y-2 text-emerald-100/80">
                            {auth?.user ? (
                                <li>
                                    <Link
                                        href={
                                            auth.user.role === 'admin'
                                                ? '/admin/dashboard'
                                                : '/dashboard'
                                        }
                                        className="hover:text-white transition font-semibold text-white"
                                    >
                                        {auth.user.role === 'admin'
                                            ? 'Kembali ke Panel Admin'
                                            : 'Buka Portal Siswa'}
                                    </Link>
                                </li>
                            ) : (
                                <>
                                    <li>
                                        <Link href="/login" className="hover:text-white transition">
                                            Masuk Portal
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/register" className="hover:text-white transition">
                                            Daftar Akun Baru
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10 py-5 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-emerald-100/60 text-center">
                    <p>© {currentYear || 2026} PPDB SMK Al-Mujtama' Pamekasan. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> by Alfiansyah
                    </p>
                </div>
            </footer>

            <MobileBottomNav items={PUBLIC_MENU_ITEMS} isActive={isMenuActive} />
        </div>
    );
}
