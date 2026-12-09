import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { BookOpen, Home, Info, Menu, Phone, School, X } from 'lucide-react';
import { setLandingMobileMenuOpen } from '../store/slices/uiSlice';

const MENU_ITEMS = [
    { href: '/', label: 'BERANDA', mobileLabel: 'Beranda', Icon: Home },
    { href: '/profile', label: 'PROFILE SEKOLAH', mobileLabel: 'Profile Sekolah', Icon: School },
    { href: '/kontak', label: 'KONTAK', mobileLabel: 'Kontak', Icon: Phone },
    { href: '/informasi', label: 'INFORMASI', mobileLabel: 'Informasi', Icon: Info },
    { href: '/brosur', label: 'BROSUR', mobileLabel: 'Brosur', Icon: BookOpen },
];

export default function PublicNavbar() {
    const { auth } = usePage().props;
    const currentUrl = usePage().url;
    const dispatch = useDispatch();
    const mobileMenuOpen = useSelector((state) => state.ui.landingMobileMenuOpen);

    const authHref = auth?.user
        ? auth.user.role === 'admin'
            ? '/admin/dashboard'
            : '/dashboard'
        : '/login';

    const isActive = (href) => {
        if (href === '/') return currentUrl === '/';
        return currentUrl.startsWith(href);
    };

    return (
        <header className="w-full sticky top-0 z-50 bg-white/95 backdrop-blur-md text-slate-800 border-b border-slate-200 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-3">
                <Link href="/" className="flex items-center gap-2.5 min-w-0">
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
                            Penerimaan Peserta Didik Baru
                        </p>
                    </div>
                </Link>

                <nav className="hidden lg:flex items-center gap-6 text-sm font-bold">
                    {MENU_ITEMS.map((item) => (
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

                <div className="hidden lg:flex items-center gap-3 shrink-0">
                    <Link
                        href="/register"
                        className="bg-green-800 hover:bg-green-900 text-white text-sm px-4 py-1.5 rounded-md font-extrabold transition shadow-sm"
                    >
                        DAFTAR
                    </Link>
                    <Link
                        href={authHref}
                        className="border border-green-800 text-green-900 text-sm font-bold rounded-md px-3.5 py-1.5 hover:bg-green-800 hover:text-white transition"
                    >
                        {auth?.user ? 'Dashboard' : 'MASUK'}
                    </Link>
                </div>

                <button
                    type="button"
                    onClick={() => dispatch(setLandingMobileMenuOpen(!mobileMenuOpen))}
                    className="lg:hidden p-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
                    aria-label="Toggle Menu"
                >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="lg:hidden bg-white border-t border-slate-100 px-4 sm:px-6 py-4 space-y-1.5 text-sm font-bold text-slate-700 shadow-lg">
                    {MENU_ITEMS.map(({ href, mobileLabel, Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => dispatch(setLandingMobileMenuOpen(false))}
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
                            href="/register"
                            onClick={() => dispatch(setLandingMobileMenuOpen(false))}
                            className="flex-1 text-center bg-green-800 hover:bg-green-900 text-white px-4 py-2.5 rounded-md font-extrabold transition"
                        >
                            DAFTAR
                        </Link>
                        <Link
                            href={authHref}
                            onClick={() => dispatch(setLandingMobileMenuOpen(false))}
                            className="flex-1 text-center border border-green-800 text-green-900 rounded-md px-4 py-2.5 hover:bg-green-800 hover:text-white transition"
                        >
                            {auth?.user ? 'Dashboard' : 'MASUK'}
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
