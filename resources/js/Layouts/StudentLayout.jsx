import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import {
    BarChart3,
    Camera,
    ClipboardList,
    FileText,
    Heart,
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
    const sidebarOpen = useSelector((state) => state.ui.studentSidebarOpen);
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);

    const currentUrl = usePage().url;

    const navItems = [
        { href: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
        { href: '/pendaftaran', label: 'Pendaftaran', Icon: ClipboardList },
        { href: '/dokumen', label: 'Dokumen', Icon: FileText },
        { href: '/status', label: 'Status', Icon: BarChart3 },
        { href: '/settings', label: 'Pengaturan', Icon: Settings },
    ];

    const isActive = (href) => currentUrl === href || currentUrl.startsWith(href + '/');

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
            <Head title={title} />
            <FlashToastListener />

            {/* Navbar */}
            <nav className="shadow-sm border-b border-gray-200 sticky top-0 z-50">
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
                    <div className="relative max-w-full px-4 sm:px-6 sm:mx-auto md:mx-28 py-3 sm:py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3 sm:gap-4">
                            <img src="/logo-amt.webp" alt="Logo" className="h-9 sm:h-10 md:h-12 w-auto" />
                            <div className="leading-tight">
                                <h1 className="text-sm sm:text-base md:text-lg font-bold text-green-900">
                                    PPDB SMK AL-MUJTAMA'
                                </h1>
                                <p className="text-[10px] sm:text-xs md:text-sm text-gray-500">
                                    Penerimaan Peserta Didik Baru Tahun Ajaran {currentYear || new Date().getFullYear()}
                                </p>
                            </div>
                        </div>

                        <div className="hidden md:block">
                            <p className="text-sm text-gray-500 font-medium">
                                Sistem Informasi PPDB Online
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Navigation */}
                <div className="bg-green-900 border-t border-green-800">
                    <div className="max-w-full px-4 sm:px-6 sm:mx-auto md:mx-28">
                        <div className="flex items-center justify-between h-14 relative">
                            <button
                                type="button"
                                onClick={() => dispatch(setStudentSidebarOpen(true))}
                                className="md:hidden text-white p-2 rounded-lg hover:bg-green-800 transition-all"
                            >
                                <Menu className="w-6 h-6" />
                            </button>

                            <div className="hidden md:flex items-center gap-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                                            isActive(item.href)
                                                ? 'bg-green-700 text-white'
                                                : 'text-white/90 hover:bg-green-800 hover:text-white'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>

                            <div className="md:hidden absolute left-1/2 -translate-x-1/2">
                                <h2 className="text-white font-bold text-sm tracking-wide">PPDB AMT</h2>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="hidden md:flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shadow-sm">
                                        <User className="w-5 h-5 text-green-900" />
                                    </div>
                                    <div className="leading-tight">
                                        <p className="text-sm font-semibold text-white">{user?.name}</p>
                                        <p className="text-xs text-white/70 uppercase tracking-widest font-bold">
                                            {user?.role}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setLogoutModalOpen(true)}
                                        className="ml-2 text-white/80 hover:text-white transition-all p-1.5 rounded-lg hover:bg-green-800"
                                        title="Keluar"
                                    >
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setLogoutModalOpen(true)}
                                    className="md:hidden text-white p-2 rounded-lg hover:bg-green-800 transition-all"
                                >
                                    <LogOut className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => dispatch(setStudentSidebarOpen(false))}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-60 md:hidden"
                />
            )}

            {/* Mobile Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-full w-72 bg-white z-70 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between p-5 border-b border-slate-100">
                    <img src="/LOGO-PPDB.png" alt="Logo" className="h-10 w-auto" />
                    <button
                        type="button"
                        onClick={() => dispatch(setStudentSidebarOpen(false))}
                        className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center gap-3 px-5 py-4 bg-green-50 border-b border-slate-100">
                    <div className="size-10 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-slate-500" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900">{user?.name}</p>
                        <p className="text-xs text-slate-500">Siswa</p>
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3">
                    <p className="px-2 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Menu Utama
                    </p>
                    {navItems.map(({ href, label, Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={() => dispatch(setStudentSidebarOpen(false))}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
                                isActive(href) ? 'bg-green-100 text-green-900' : 'text-slate-600'
                            }`}
                        >
                            <Icon className="w-5 h-5 shrink-0" />
                            <span className="text-sm font-medium">{label}</span>
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1">{children}</div>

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
                            <h5 className="text-lg font-bold mb-8 text-yellow-500">Menu Siswa</h5>
                            <ul className="space-y-4 text-white/60">
                                {navItems.map((item) => (
                                    <li key={item.href}>
                                        <Link href={item.href} className="hover:text-white transition-colors">
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h5 className="text-lg font-bold mb-8 text-yellow-500">Tautan Publik</h5>
                            <ul className="space-y-4 text-white/60">
                                <li><Link href="/informasi" className="hover:text-white transition-colors">Informasi PPDB</Link></li>
                                <li><Link href="/brosur" className="hover:text-white transition-colors">Brosur</Link></li>
                                <li><Link href="/kontak" className="hover:text-white transition-colors">Kontak Panitia</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-white/40 text-sm text-center md:text-left">
                            &copy; {currentYear || new Date().getFullYear()} PPDB SMK AL-MUJTAMA' Pamekasan. Hak Cipta Dilindungi Undang-Undang.
                        </p>
                        <p className="text-white/40 text-sm flex items-center gap-1">
                            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by{' '}
                            <span className="text-white/70 font-semibold">Alfiansyah</span>
                        </p>
                    </div>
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
