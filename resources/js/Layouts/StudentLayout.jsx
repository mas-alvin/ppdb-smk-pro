import React, { useEffect, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    BarChart3,
    ClipboardList,
    FileText,
    Heart,
    Camera,
    Home,
    LayoutDashboard,
    LogOut,
    PlaySquare,
    Settings,
} from 'lucide-react';
import FlashToastListener from '../components/FlashToastListener';
import ConfirmModal from '../components/ConfirmModal';
import MobileBottomNav from '../components/MobileBottomNav';

export default function StudentLayout({ title = 'Portal PPDB', children }) {
    const { auth, currentYear } = usePage().props;
    const user = auth?.user;
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);

    const currentUrl = usePage().url;
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navItems = [
        { href: '/dashboard', label: 'DASHBOARD', mobileLabel: 'Dashboard', shortLabel: 'Home', Icon: LayoutDashboard },
        { href: '/pendaftaran', label: 'PENDAFTARAN', mobileLabel: 'Pendaftaran', shortLabel: 'Daftar', Icon: ClipboardList },
        { href: '/dokumen', label: 'DOKUMEN', mobileLabel: 'Dokumen', shortLabel: 'Dokumen', Icon: FileText },
        { href: '/status', label: 'STATUS', mobileLabel: 'Status', shortLabel: 'Status', Icon: BarChart3 },
        { href: '/settings', label: 'PENGATURAN', mobileLabel: 'Pengaturan', shortLabel: 'Akun', Icon: Settings },
    ];

    const isActive = (href) => currentUrl === href || currentUrl.startsWith(href + '/');

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="font-[family-name:var(--font-landing)] bg-white text-slate-800 min-h-screen flex flex-col overflow-x-clip">
            <Head title={`${title} — PPDB SMK Al-Mujtama'`} />
            <FlashToastListener />

            {/* Navbar Putih Sticky -> Morph ke Kapsul saat scroll di desktop */}
            <header
                className={`w-full sticky top-0 z-50 transition-all duration-300 ease-out ${
                    isScrolled ? 'lg:pt-3 lg:px-6' : 'pt-0 px-0'
                }`}
            >
                <div
                    className={`mx-auto flex items-center justify-between gap-3 transition-all duration-300 ease-out ${
                        isScrolled
                            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm px-4 py-2.5 lg:max-w-5xl lg:rounded-full lg:bg-white/80 lg:backdrop-blur-xl lg:border lg:border-white/70 lg:ring-1 lg:ring-slate-200/80 lg:shadow-[0_12px_32px_rgba(15,23,42,0.12)] lg:px-6 lg:py-2.5'
                            : 'max-w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm px-4 sm:px-6 py-2.5 sm:py-3.5 lg:px-10'
                    }`}
                >
                    <Link href="/" className="flex items-center gap-2.5 min-w-0" title="Ke Halaman Depan">
                        <div className="w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center overflow-hidden p-1 shrink-0">
                            <img
                                src="/logo-amt.webp"
                                alt="Logo SMK Al-Mujtama'"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <div className="leading-tight min-w-0">
                            <p className="font-extrabold text-sm sm:text-lg text-green-950 truncate">
                                SMK Al-Mujtama'
                            </p>
                            <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate">
                                Portal Calon Peserta Didik
                            </p>
                        </div>
                    </Link>

                    <nav className="hidden lg:flex items-center gap-6 text-sm font-bold">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`transition py-1 border-b-2 whitespace-nowrap ${
                                    isActive(item.href)
                                        ? 'text-green-800 border-green-700'
                                        : 'text-slate-700 border-transparent hover:text-green-700'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-50 border border-emerald-200 text-green-900 text-xs font-bold">
                            <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                            <span className="max-w-[120px] truncate">{user?.name || 'Siswa'}</span>
                        </div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 border border-green-800 text-green-900 text-xs font-bold rounded-md px-3 py-1.5 hover:bg-green-800 hover:text-white transition"
                            title="Halaman Depan"
                        >
                            <Home className="w-3.5 h-3.5" />
                            <span>Beranda</span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setLogoutModalOpen(true)}
                            className="p-2 rounded-md border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition"
                            title="Keluar"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex lg:hidden items-center gap-2 shrink-0">
                        <Link
                            href="/"
                            className="p-2 rounded-full border border-green-800/30 text-green-900 hover:bg-green-50 transition"
                            title="Halaman Depan"
                        >
                            <Home className="w-4 h-4" />
                        </Link>
                        <button
                            type="button"
                            onClick={() => setLogoutModalOpen(true)}
                            className="p-2 rounded-full border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-red-50 transition"
                            title="Keluar"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Footer (Seragam dengan Welcome.jsx & PublicLayout.jsx) */}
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
                        <p className="font-extrabold text-base text-yellow-400 mb-3">Menu Siswa</p>
                        <ul className="space-y-2 text-emerald-100/80">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="hover:text-white transition">
                                        {item.mobileLabel}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className="font-extrabold text-base text-yellow-400 mb-3">Tautan Publik</p>
                        <ul className="space-y-2 text-emerald-100/80">
                            <li>
                                <Link href="/" className="hover:text-white transition">
                                    Beranda PPDB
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
                </div>
                <div className="border-t border-white/10 py-5 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-emerald-100/60 text-center">
                    <p>© {currentYear || 2026} PPDB SMK Al-Mujtama' Pamekasan. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> by Alfiansyah
                    </p>
                </div>
            </footer>

            <MobileBottomNav items={navItems} isActive={isActive} />

            <ConfirmModal
                open={logoutModalOpen}
                title="Logout?"
                message="Anda akan keluar dari portal pendaftaran."
                confirmText="Ya, Keluar"
                variant="warning"
                onConfirm={handleLogout}
                onClose={() => setLogoutModalOpen(false)}
            />
        </div>
    );
}
