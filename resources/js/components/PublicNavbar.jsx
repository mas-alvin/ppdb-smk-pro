import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Home, Info, LayoutDashboard, Phone, School, ShieldCheck } from 'lucide-react';

export const PUBLIC_MENU_ITEMS = [
    { href: '/', label: 'BERANDA', mobileLabel: 'Beranda', shortLabel: 'Beranda', Icon: Home },
    { href: '/profile', label: 'PROFILE SEKOLAH', mobileLabel: 'Profile Sekolah', shortLabel: 'Profil', Icon: School },
    { href: '/kontak', label: 'KONTAK', mobileLabel: 'Kontak', shortLabel: 'Kontak', Icon: Phone },
    { href: '/informasi', label: 'INFORMASI', mobileLabel: 'Informasi', shortLabel: 'Info', Icon: Info },
    { href: '/brosur', label: 'BROSUR', mobileLabel: 'Brosur', shortLabel: 'Brosur', Icon: BookOpen },
];

export default function PublicNavbar() {
    const { auth } = usePage().props;
    const currentUrl = usePage().url;

    const isAdmin = auth?.user?.role === 'admin';
    const authHref = auth?.user ? (isAdmin ? '/admin/dashboard' : '/dashboard') : '/login';
    const authLabel = isAdmin ? 'Panel Admin' : 'Portal Siswa';
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (href) => {
        if (href === '/') return currentUrl === '/';
        return currentUrl.startsWith(href);
    };

    return (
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
                <Link href="/" className="flex items-center gap-2.5 min-w-0">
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
                            Penerimaan Peserta Didik Baru
                        </p>
                    </div>
                </Link>

                <nav className="hidden lg:flex items-center gap-6 text-sm font-bold">
                    {PUBLIC_MENU_ITEMS.map((item) => (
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
                    {auth?.user ? (
                        <>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-50 border border-emerald-200 text-green-900 text-xs font-bold">
                                <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                                <span className="max-w-[130px] truncate">{auth.user.name}</span>
                            </div>
                            <Link
                                href={authHref}
                                className="inline-flex items-center gap-1.5 bg-green-800 hover:bg-green-900 text-white text-sm px-4 py-1.5 rounded-md font-extrabold transition shadow-sm"
                            >
                                {isAdmin ? (
                                    <ShieldCheck className="w-4 h-4 shrink-0" />
                                ) : (
                                    <LayoutDashboard className="w-4 h-4 shrink-0" />
                                )}
                                <span>{authLabel}</span>
                            </Link>
                        </>
                    ) : (
                        <>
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
                                MASUK
                            </Link>
                        </>
                    )}
                </div>

                {/* Tombol ringkas Auth di header mobile (menu utama pindah ke floating bottom nav) */}
                <div className="flex lg:hidden items-center gap-2 shrink-0">
                    {auth?.user ? (
                        <Link
                            href={authHref}
                            className="inline-flex items-center gap-1.5 bg-green-800 hover:bg-green-900 text-white text-xs px-3 py-1.5 rounded-full font-extrabold transition shadow-sm"
                        >
                            {isAdmin ? <ShieldCheck className="w-3.5 h-3.5" /> : <LayoutDashboard className="w-3.5 h-3.5" />}
                            <span>{isAdmin ? 'Admin' : 'Portal'}</span>
                        </Link>
                    ) : (
                        <>
                            <Link
                                href="/register"
                                className="bg-green-800 hover:bg-green-900 text-white text-xs px-3 py-1.5 rounded-full font-extrabold transition shadow-sm"
                            >
                                DAFTAR
                            </Link>
                            <Link
                                href={authHref}
                                className="border border-green-800 text-green-900 text-xs font-bold rounded-full px-3 py-1.5 hover:bg-green-800 hover:text-white transition"
                            >
                                MASUK
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
