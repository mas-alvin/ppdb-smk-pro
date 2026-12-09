import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Activity,
    BarChart2,
    Bell,
    BellOff,
    ChevronDown,
    FileCheck2,
    GitBranch,
    Home,
    LogOut,
    Menu,
    Settings,
    UserPlus,
} from 'lucide-react';
import {
    setAdminSidebarOpen,
    toggleAdminSidebarCollapsed,
} from '../store/slices/uiSlice';
import LucideNavIcon from '../components/LucideNavIcon';
import FlashToastListener from '../components/FlashToastListener';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminLayout({ title = 'Dashboard', breadcrumbs = [], children }) {
    const { auth, adminNavigation = [], adminNotifications } = usePage().props;
    const user = auth?.user;
    const dispatch = useDispatch();
    const sidebarOpen = useSelector((state) => state.ui.adminSidebarOpen);
    const sidebarCollapsed = useSelector((state) => state.ui.adminSidebarCollapsed);

    const [notifOpen, setNotifOpen] = useState(false);
    const [avatarOpen, setAvatarOpen] = useState(false);
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);

    const handleToggleSidebar = () => {
        if (window.innerWidth < 768) {
            dispatch(setAdminSidebarOpen(!sidebarOpen));
        } else {
            dispatch(toggleAdminSidebarCollapsed());
        }
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    const currentUrl = usePage().url;

    const extraLinks = [
        { href: '/admin/documents', label: 'Verifikasi Berkas', Icon: FileCheck2 },
        { href: '/admin/pipeline', label: 'Pipeline Seleksi', Icon: GitBranch },
        { href: '/admin/reporting', label: 'Analitik & Laporan', Icon: BarChart2 },
        { href: '/admin/activity', label: 'Riwayat Aktivitas', Icon: Activity },
    ];

    return (
        <div className="bg-slate-50 font-sans text-slate-900 min-h-screen flex overflow-hidden">
            <Head title={`${title} — Admin PPDB`} />
            <FlashToastListener />

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => dispatch(setAdminSidebarOpen(false))}
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-emerald-800 text-white shadow-2xl transform transition-all duration-300 ease-in-out md:relative md:translate-x-0 border-r border-white/5 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } ${sidebarCollapsed ? 'md:w-20' : 'w-68'}`}
            >
                <div className="flex items-center gap-4 h-20 px-6 bg-emerald-900 border-b border-yellow-500 flex-shrink-0 overflow-hidden relative">
                    <div
                        className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay"
                        style={{ backgroundColor: '#0d9488' }}
                    />
                    <img src="/logo-amt.webp" alt="Logo" className="size-10 shrink-0" />
                    {!sidebarCollapsed && (
                        <div className="flex flex-col z-10">
                            <span className="text-sm font-black tracking-[0.2em] text-yellow-500 uppercase">
                                ADMIN PANEL
                            </span>
                            <span className="text-xs font-bold text-white/60">
                                PPDB SMK AL-MUJTAMA'
                            </span>
                        </div>
                    )}
                </div>

                <nav className="flex-1 px-4 py-8 space-y-8 overflow-y-auto">
                    {adminNavigation.map((group) => (
                        <div key={group.id}>
                            {!sidebarCollapsed && (
                                <p className="px-4 mb-4 text-[10px] font-black text-emerald-500/70 uppercase tracking-[0.25em]">
                                    {group.section_label}
                                </p>
                            )}
                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const active = item.active;
                                    return (
                                        <Link
                                            key={item.id}
                                            href={item.disabled ? '#' : item.url}
                                            onClick={() => dispatch(setAdminSidebarOpen(false))}
                                            title={item.label}
                                            className={`group flex items-center gap-3 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${
                                                active
                                                    ? 'bg-emerald-900 text-white shadow-lg border-l-4 border-yellow-500 pl-3'
                                                    : 'text-emerald-100/70 hover:bg-emerald-900/50 hover:text-white hover:pl-5 pl-4'
                                            } ${item.disabled ? 'opacity-40 pointer-events-none' : ''}`}
                                        >
                                            <div className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                                                <LucideNavIcon name={item.icon} className="w-5 h-5" />
                                            </div>
                                            {!sidebarCollapsed && (
                                                <span className="whitespace-nowrap tracking-tight">
                                                    {item.label}
                                                </span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                    {/* Extra Operational Modules */}
                    <div>
                        {!sidebarCollapsed && (
                            <p className="px-4 mb-4 text-[10px] font-black text-emerald-500/70 uppercase tracking-[0.25em]">
                                Operasional & Audit
                            </p>
                        )}
                        <div className="space-y-1">
                            {extraLinks.map(({ href, label, Icon }) => {
                                const active = currentUrl.startsWith(href);
                                return (
                                    <Link
                                        key={href}
                                        href={href}
                                        onClick={() => dispatch(setAdminSidebarOpen(false))}
                                        title={label}
                                        className={`group flex items-center gap-3 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${
                                            active
                                                ? 'bg-emerald-900 text-white shadow-lg border-l-4 border-yellow-500 pl-3'
                                                : 'text-emerald-100/70 hover:bg-emerald-900/50 hover:text-white hover:pl-5 pl-4'
                                        }`}
                                    >
                                        <div className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        {!sidebarCollapsed && (
                                            <span className="whitespace-nowrap tracking-tight">{label}</span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </nav>

                <div className="p-6 border-t border-white/5 bg-emerald-900/30">
                    <div className="flex items-center gap-4">
                        <div className="relative shrink-0">
                            <img
                                className="size-10 rounded-full border-2 border-yellow-500/30"
                                src="https://ui-avatars.com/api/?name=Admin+PPDB&background=f59e0b&color=064e3b&size=64"
                                alt="Admin"
                            />
                            <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-emerald-800 rounded-full" />
                        </div>
                        {!sidebarCollapsed && (
                            <>
                                <div className="min-w-0">
                                    <p className="text-sm font-black text-white truncate">
                                        {user?.name || 'Administrator'}
                                    </p>
                                    <p className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest">
                                        Main Office
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setLogoutModalOpen(true)}
                                    className="ml-auto text-emerald-400 hover:text-red-400 transition-all hover:scale-110"
                                    title="Keluar"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </aside>

            {/* Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
                {/* Navbar */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 z-30 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={handleToggleSidebar}
                            className="p-2 rounded-lg text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all focus:outline-none"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <div className="ml-1">
                            <h1 className="text-base md:text-lg font-bold text-gray-800 leading-tight">
                                {title}
                            </h1>
                            <p className="hidden sm:block text-[11px] text-emerald-600 font-medium uppercase tracking-wider">
                                PPDB · Panel kontrol
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
                        {/* Bell Notifications */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setNotifOpen(!notifOpen);
                                    setAvatarOpen(false);
                                }}
                                className="relative p-2 rounded-lg text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors focus:outline-none"
                            >
                                <Bell className="w-5 h-5" />
                                {adminNotifications?.pending_count > 0 && (
                                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                                )}
                            </button>

                            {notifOpen && (
                                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                                    <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
                                        <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                                            Notifikasi
                                        </span>
                                        {adminNotifications?.pending_count > 0 && (
                                            <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-600 rounded-full">
                                                {adminNotifications.pending_count} Pending
                                            </span>
                                        )}
                                    </div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {adminNotifications?.items?.length > 0 ? (
                                            adminNotifications.items.map((n) => (
                                                <Link
                                                    key={n.id}
                                                    href={n.url}
                                                    onClick={() => setNotifOpen(false)}
                                                    className="flex gap-3 px-4 py-3 hover:bg-slate-50 border-b border-gray-50 last:border-0 transition-colors"
                                                >
                                                    <div className="shrink-0 size-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
                                                        <UserPlus className="w-4 h-4" />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-xs font-bold text-gray-800 truncate uppercase">
                                                            Pendaftar Baru
                                                        </p>
                                                        <p className="text-[11px] text-gray-500 truncate mt-0.5">
                                                            {n.nama_lengkap}
                                                        </p>
                                                        <span className="text-[9px] font-semibold text-emerald-600 block mt-1 uppercase">
                                                            {n.created_at_human}
                                                        </span>
                                                    </div>
                                                </Link>
                                            ))
                                        ) : (
                                            <div className="px-4 py-6 text-center text-gray-400">
                                                <BellOff className="w-6 h-6 mx-auto mb-1" />
                                                <p className="text-xs font-medium">Tidak ada notifikasi baru</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="px-4 py-2 border-t border-gray-100 bg-slate-50 text-center">
                                        <Link
                                            href="/admin/registrations"
                                            onClick={() => setNotifOpen(false)}
                                            className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 transition-colors uppercase tracking-wider"
                                        >
                                            Lihat Semua Pendaftaran
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="h-8 w-px bg-gray-200 mx-1 hidden md:block" />

                        {/* Avatar Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setAvatarOpen(!avatarOpen);
                                    setNotifOpen(false);
                                }}
                                className="flex items-center gap-2 pl-1 cursor-pointer group select-none"
                            >
                                <img
                                    className="w-9 h-9 rounded-lg border-2 border-transparent group-hover:border-emerald-500 transition-all shadow-sm"
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                                        user?.name || 'Admin'
                                    )}&background=d1fae5&color=065f46&size=64`}
                                    alt="Avatar"
                                />
                                <div className="hidden md:flex items-center gap-1 pr-1">
                                    <span className="text-sm font-bold text-gray-700 group-hover:text-emerald-700">
                                        {user?.name}
                                    </span>
                                    <ChevronDown
                                        className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                                            avatarOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </div>
                            </button>

                            {avatarOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                                    <div className="px-4 py-2.5 border-b border-gray-100">
                                        <p className="text-xs font-semibold text-gray-400">Masuk sebagai</p>
                                        <p className="text-sm font-bold text-gray-800 truncate uppercase mt-0.5">
                                            {user?.name}
                                        </p>
                                        <p className="text-[10px] text-gray-500 font-medium truncate mt-0.5">
                                            {user?.email}
                                        </p>
                                    </div>
                                    <div className="py-1">
                                        <Link
                                            href="/admin/settings"
                                            onClick={() => setAvatarOpen(false)}
                                            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                                        >
                                            <Settings className="w-4 h-4" />
                                            Pengaturan Sistem
                                        </Link>
                                    </div>
                                    <div className="border-t border-gray-100 py-1">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setAvatarOpen(false);
                                                setLogoutModalOpen(true);
                                            }}
                                            className="w-full flex items-center gap-2 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors text-left"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Keluar / Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Main Scrollable Content */}
                <main className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
                    {breadcrumbs?.length > 0 && (
                        <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                            <Link href="/admin/dashboard" className="hover:text-green-900 flex items-center gap-1">
                                <Home className="w-3.5 h-3.5" />
                                Admin
                            </Link>
                            {breadcrumbs.map((b, idx) => (
                                <React.Fragment key={idx}>
                                    <span>/</span>
                                    {b.url ? (
                                        <Link href={b.url} className="hover:text-green-900">
                                            {b.label}
                                        </Link>
                                    ) : (
                                        <span className="text-green-900">{b.label}</span>
                                    )}
                                </React.Fragment>
                            ))}
                        </nav>
                    )}

                    {children}
                </main>
            </div>

            <ConfirmModal
                open={logoutModalOpen}
                title="Logout Admin?"
                message="Anda akan keluar dari panel kontrol administrator."
                confirmText="Ya, Keluar"
                variant="warning"
                onConfirm={handleLogout}
                onClose={() => setLogoutModalOpen(false)}
            />
        </div>
    );
}
