import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import {
    BookOpen,
    Camera,
    ClipboardList,
    Heart,
    Home,
    Info,
    Menu,
    Phone,
    PlaySquare,
    School,
    X,
} from 'lucide-react';
import { setLandingMobileMenuOpen } from '../store/slices/uiSlice';
import FlashToastListener from '../components/FlashToastListener';

export default function PublicLayout({ title = 'PPDB SMK Al-Mujtama\'', children }) {
    const dispatch = useDispatch();
    const mobileOpen = useSelector((state) => state.ui.landingMobileMenuOpen);
    const currentYear = new Date().getFullYear();

    return (
        <div className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
            <Head title={title} />
            <FlashToastListener />

            {/* Navbar */}
            <nav className="shadow-sm border-b border-gray-200 sticky top-0 z-50">
                {/* Top Header */}
                <div className="bg-white relative overflow-hidden">
                    <div
                        className="absolute inset-0 opacity-5 pointer-events-none mix-blend-multiply top-0 left-0 w-full h-full"
                        style={{
                            backgroundImage: "url('/batik-pattern.png')",
                            backgroundSize: '400px',
                            backgroundRepeat: 'repeat',
                            backgroundPosition: 'center center',
                        }}
                    />
                    <div className="relative max-w-full px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-3 sm:gap-4">
                            <img src="/logo-amt.webp" alt="Logo" className="h-9 sm:h-10 md:h-12 w-auto" />
                            <div className="leading-tight">
                                <h1 className="text-sm sm:text-base md:text-lg font-bold text-green-900">
                                    PPDB SMK AL-MUJTAMA'
                                </h1>
                                <p className="text-[10px] sm:text-xs md:text-sm text-gray-500">
                                    Penerimaan Peserta Didik Baru Tahun Ajaran {currentYear}
                                </p>
                            </div>
                        </Link>

                        <div className="hidden md:block">
                            <p className="text-sm text-gray-500 font-medium">
                                Sistem Informasi PPDB Online
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Navigation */}
                <div className="bg-green-900 border-t border-green-800">
                    <div className="max-w-auto px-4 sm:px-6">
                        <div className="flex items-center justify-between h-14 relative">
                            <button
                                type="button"
                                onClick={() => dispatch(setLandingMobileMenuOpen(true))}
                                className="md:hidden text-white p-2 rounded-lg hover:bg-green-800 transition-all"
                            >
                                <Menu className="w-6 h-6" />
                            </button>

                            <div className="hidden md:flex items-center gap-1">
                                <Link
                                    href="/"
                                    className="px-4 py-2 text-sm font-semibold rounded-lg text-white/90 hover:bg-green-800 hover:text-white transition-all"
                                >
                                    Beranda
                                </Link>
                                <Link
                                    href="/profile"
                                    className="px-4 py-2 text-sm font-semibold rounded-lg text-white/90 hover:bg-green-800 hover:text-white transition-all"
                                >
                                    Profile Sekolah
                                </Link>
                                <Link
                                    href="/kontak"
                                    className="px-4 py-2 text-sm font-semibold rounded-lg text-white/90 hover:bg-green-800 hover:text-white transition-all"
                                >
                                    Kontak
                                </Link>
                                <Link
                                    href="/informasi"
                                    className="px-4 py-2 text-sm font-semibold rounded-lg text-white/90 hover:bg-green-800 hover:text-white transition-all"
                                >
                                    Informasi
                                </Link>
                                <Link
                                    href="/brosur"
                                    className="px-4 py-2 text-sm font-semibold rounded-lg text-white/90 hover:bg-green-800 hover:text-white transition-all"
                                >
                                    Brosur
                                </Link>
                            </div>

                            <div className="md:hidden absolute left-1/2 -translate-x-1/2">
                                <h2 className="text-white font-bold text-sm tracking-wide">PPDB AMT</h2>
                            </div>

                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-bold text-sm px-5 py-2 rounded-lg transition-all shadow-sm"
                                >
                                    MASUK
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-white hover:bg-gray-100 text-green-900 font-bold text-sm px-5 py-2 rounded-lg transition-all shadow-sm"
                                >
                                    DAFTAR
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar Overlay */}
            {mobileOpen && (
                <div
                    onClick={() => dispatch(setLandingMobileMenuOpen(false))}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-60 md:hidden"
                />
            )}

            {/* Mobile Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-full w-72 bg-white z-70 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between p-5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <img src="/logo-amt.webp" alt="Logo" className="h-10 w-auto" />
                        <div className="flex flex-col justify-center">
                            <span className="text-green-900 font-black tracking-wide text-lg leading-tight">
                                PPDB <span className="text-yellow-600">AMT</span>
                            </span>
                            <span className="text-xs text-gray-400 font-medium leading-tight">
                                TAHUN AJARAN {currentYear}
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => dispatch(setLandingMobileMenuOpen(false))}
                        className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3">
                    <p className="px-2 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Navigasi
                    </p>
                    {[
                        { href: '/', label: 'Beranda', Icon: Home },
                        { href: '/profile', label: 'Profile Sekolah', Icon: School },
                        { href: '/register', label: 'Pendaftaran', Icon: ClipboardList },
                        { href: '/kontak', label: 'Kontak', Icon: Phone },
                        { href: '/informasi', label: 'Informasi', Icon: Info },
                        { href: '/brosur', label: 'Brosur', Icon: BookOpen },
                    ].map(({ href, label, Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => dispatch(setLandingMobileMenuOpen(false))}
                            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors mb-1"
                        >
                            <Icon className="w-5 h-5 shrink-0 text-green-700" />
                            <span className="text-sm font-medium">{label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100 space-y-2">
                    <Link
                        href="/login"
                        onClick={() => dispatch(setLandingMobileMenuOpen(false))}
                        className="flex items-center justify-center w-full py-3 rounded-lg bg-green-50 text-green-900 font-bold text-sm border border-green-100 transition-all"
                    >
                        Masuk
                    </Link>
                    <Link
                        href="/register"
                        onClick={() => dispatch(setLandingMobileMenuOpen(false))}
                        className="flex items-center justify-center w-full py-3 rounded-lg bg-green-900 text-white font-bold text-sm transition-all"
                    >
                        Daftar Sekarang
                    </Link>
                </div>
            </aside>

            {/* Main */}
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="bg-green-950 text-white py-16">
                <div className="max-w-full px-4 sm:mx-auto md:mx-28">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2">
                                <img src="/logo-amt.webp" alt="Logo" className="h-14 w-auto p-2 rounded-lg" />
                                <h1 className="text-lg font-bold">PPDB SMK AL-MUJTAMA' PAMEKASAN</h1>
                            </div>
                            <p className="text-white/60 max-w-sm leading-relaxed my-8">
                                SMK AL-MUJTAMA' Pamekasan berkomitmen untuk mencetak generasi yang cerdas secara intelektual dan memiliki kedalaman spiritual yang kuat.
                            </p>
                            <div className="flex gap-4">
                                <a
                                    href="https://www.tiktok.com/@smkalmujtama?is_from_webapp=1&sender_device=pc"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="size-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-green-950 transition-all font-black text-xs"
                                >
                                    TT
                                </a>
                                <a
                                    href="https://www.instagram.com/smk_almujtama?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram"
                                    className="size-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-green-950 transition-all"
                                >
                                    <Camera className="w-5 h-5" />
                                </a>
                                <a
                                    href="https://youtube.com/@smkalmujtama?si=Vk7bjSLToNdefgua"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="YouTube"
                                    className="size-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-green-950 transition-all"
                                >
                                    <PlaySquare className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h5 className="text-lg font-bold mb-8 text-yellow-500">Navigasi</h5>
                            <ul className="space-y-4 text-white/60">
                                <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
                                <li><Link href="/profile" className="hover:text-white transition-colors">Profil Sekolah</Link></li>
                                <li><Link href="/register" className="hover:text-white transition-colors">Pendaftaran</Link></li>
                                <li><Link href="/kontak" className="hover:text-white transition-colors">Kontak</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h5 className="text-lg font-bold mb-8 text-yellow-500">Tautan Penting</h5>
                            <ul className="space-y-4 text-white/60">
                                <li><Link href="/informasi" className="hover:text-white transition-colors">Informasi PPDB</Link></li>
                                <li><Link href="/brosur" className="hover:text-white transition-colors">Brosur Pendaftaran</Link></li>
                                <li><Link href="/login" className="hover:text-white transition-colors">Login Portal</Link></li>
                                <li><Link href="/register" className="hover:text-white transition-colors">Buat Akun</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-white/40 text-sm text-center md:text-left">
                            &copy; {currentYear} PPDB SMK AL-MUJTAMA' Pamekasan. Hak Cipta Dilindungi Undang-Undang.
                        </p>
                        <p className="text-white/40 text-sm flex items-center gap-1">
                            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by{' '}
                            <span className="text-white/70 font-semibold">Alfiansyah</span>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
