import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import {
    BarChart3,
    Camera,
    ClipboardList,
    FileText,
    Heart,
    Home,
    LayoutDashboard,
    LogOut,
    Menu,
    PlaySquare,
    Settings,
    User,
    X,
} from 'lucide-react';
import { setStudentSidebarOpen } from '../store/slices/uiSlice';
import FlashToastListener from '../components/FlashToastListener';
import ConfirmModal from '../components/ConfirmModal';

export default function StudentLayout({ title = 'Portal PPDB', children }) {
    const { auth, currentYear } = usePage().props;
    const user = auth?.user;
    const dispatch = useDispatch();
    const mobileMenuOpen = useSelector((state) => state.ui.studentSidebarOpen);
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);

    const currentUrl = usePage().url;

    const navItems = [
        { href: '/dashboard', label: 'DASHBOARD', mobileLabel: 'Dashboard', Icon: LayoutDashboard },
        { href: '/pendaftaran', label: 'PENDAFTARAN', mobileLabel: 'Pendaftaran', Icon: ClipboardList },
        { href: '/dokumen', label: 'DOKUMEN', mobileLabel: 'Dokumen', Icon: FileText },
        { href: '/status', label: 'STATUS', mobileLabel: 'Status', Icon: BarChart3 },
        { href: '/settings', label: 'PENGATURAN', mobileLabel: 'Pengaturan', Icon: Settings },
    ];

    const isActive = (href) => currentUrl === href || currentUrl.startsWith(href + '/');

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="font-[family-name:var(--font-landing)] bg-white text-slate-800 min-h-screen flex flex-col overflow-x-hidden">
            <Head title={`${title} — PPDB SMK Al-Mujtama'`} />
            <FlashToastListener />

            {/* Navbar Putih Sticky (Seragam dengan PublicNavbar / Landing Page) */}
            <header className="w-full sticky top-0 z-50 bg-white/95 backdrop-blur-md text-slate-800 border-b border-slate-200 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-3">
                    <Link href="/" className="flex items-center gap-2.5 min-w-0" title="Ke Halaman Depan">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-green-50 border border-green-200 flex items-center justify-center overflow-hidden p-1 shrink-0">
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

                    <button
                        type="button"
                        onClick={() => dispatch(setStudentSidebarOpen(!mobileMenuOpen))}
                        className="lg:hidden p-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {mobileMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-slate-100 px-4 sm:px-6 py-4 space-y-1.5 text-sm font-bold text-slate-700 shadow-lg">
                        <div className="flex items-center gap-2.5 px-3 py-2 mb-2 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-bold text-green-950">
                            <User className="w-4 h-4 text-emerald-700 shrink-0" />
                            <span className="truncate">{user?.name || 'Calon Siswa'}</span>
                        </div>
                        {navItems.map(({ href, mobileLabel, Icon }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => dispatch(setStudentSidebarOpen(false))}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${
                                    isActive(href)
                                        ? 'bg-green-50 text-green-800'
                                        : 'hover:bg-slate-50 hover:text-green-700'
                                }`}
                            >
                                <Icon className="w-4 h-4 shrink-0 text-green-700" />
                                <span>{mobileLabel}</span>
                            </Link>
                        ))}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-3 mt-2 border-t border-slate-100">
                            <Link
                                href="/"
                                onClick={() => dispatch(setStudentSidebarOpen(false))}
                                className="flex-1 inline-flex items-center justify-center gap-2 border border-green-800 text-green-900 rounded-md px-4 py-2.5 hover:bg-green-800 hover:text-white transition"
                            >
                                <Home className="w-4 h-4" />
                                <span>Halaman Depan</span>
                            </Link>
                            <button
                                type="button"
                                onClick={() => {
                                    dispatch(setStudentSidebarOpen(false));
                                    setLogoutModalOpen(true);
                                }}
                                className="flex-1 inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-md font-extrabold transition"
                            >
                                <LogOut className="w-4 h-4" />
                                <span>Keluar</span>
                            </button>
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Footer (Seragam dengan Welcome.jsx & PublicLayout.jsx) */}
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
