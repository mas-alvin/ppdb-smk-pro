import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Activity,
    BarChart2,
    Bell,
    BellOff,
    ChevronDown,
    ChevronRight,
    ExternalLink,
    FileCheck2,
    GitBranch,
    Home,
    LayoutDashboard,
    LogOut,
    Menu,
    Settings,
    User,
    UserPlus,
} from 'lucide-react';
import {
    setAdminSidebarOpen,
    toggleAdminSidebarCollapsed,
} from '../store/slices/uiSlice';
import LucideNavIcon from '../components/LucideNavIcon';
import FlashToastListener from '../components/FlashToastListener';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminLayout({
    title = 'Dashboard',
    subtitle = '',
    headerIcon: HeaderIcon = null,
    headerActions = null,
    hidePageHeader = false,
    breadcrumbs = [],
    children,
}) {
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
        <div className="bg-[#f4f7f6] font-sans text-slate-900 min-h-screen flex overflow-hidden">
            <Head title={`${title} — Admin PPDB`} />
            <FlashToastListener />

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => dispatch(setAdminSidebarOpen(false))}
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
                />
            )}

            {/* Sidebar Dark Forest Green */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#064428] text-white shadow-xl transform transition-all duration-300 ease-in-out md:relative md:translate-x-0 border-r border-emerald-950/30 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } ${sidebarCollapsed ? 'md:w-20' : 'w-64'}`}
            >
                {/* Brand Header -> Link ke Landing Page */}
                <Link
                    href="/"
                    title="Ke Halaman Depan PPDB (Tetap Login)"
                    className="group flex items-center gap-3 h-16 px-4 bg-[#053b22] hover:bg-[#04311b] border-b border-white/10 shrink-0 overflow-hidden transition-colors"
                >
                    <img src="/logo-amt.webp" alt="Logo" className="size-9 shrink-0 object-contain" />
                    {!sidebarCollapsed && (
                        <div className="flex flex-col min-w-0 flex-1">
                            <span className="text-xs font-extrabold tracking-wide text-white group-hover:text-[#d9f99d] uppercase truncate transition-colors">
                                PPDB AL-MUJTAMA'
                            </span>
                            <span className="text-[9px] font-semibold tracking-wider text-emerald-300/80 uppercase truncate flex items-center gap-1">
                                HALAMAN DEPAN <ExternalLink className="w-2.5 h-2.5 inline shrink-0" />
                            </span>
                        </div>
                    )}
                </Link>

                {/* Navigation */}
                <nav className="flex-1 py-5 space-y-6 overflow-y-auto">
                    {adminNavigation.map((group) => (
                        <div key={group.id}>
                            {!sidebarCollapsed && (
                                <p className="px-4 mb-2 text-[10px] font-bold text-emerald-300/60 uppercase tracking-wider">
                                    {group.section_label}
                                </p>
                            )}
                            <div className="space-y-0.5">
                                {group.items.map((item) => {
                                    const active = item.active;
                                    return (
                                        <Link
                                            key={item.id}
                                            href={item.disabled ? '#' : item.url}
                                            onClick={() => dispatch(setAdminSidebarOpen(false))}
                                            title={item.label}
                                            className={`group flex items-center gap-3 px-4 py-2.5 text-[13px] border-l-4 transition-all duration-150 ${
                                                active
                                                    ? 'bg-[#04311b] border-[#d9f99d] text-[#d9f99d] font-semibold'
                                                    : 'border-transparent text-emerald-100/80 font-medium hover:bg-white/5 hover:text-white'
                                            } ${item.disabled ? 'opacity-40 pointer-events-none' : ''}`}
                                        >
                                            <div
                                                className={`shrink-0 ${
                                                    active
                                                        ? 'text-[#d9f99d]'
                                                        : 'text-emerald-200/70 group-hover:text-white'
                                                }`}
                                            >
                                                <LucideNavIcon name={item.icon} className="w-[18px] h-[18px]" />
                                            </div>
                                            {!sidebarCollapsed && (
                                                <span className="truncate">{item.label}</span>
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
                            <p className="px-4 mb-2 text-[10px] font-bold text-emerald-300/60 uppercase tracking-wider">
                                Operasional &amp; Audit
                            </p>
                        )}
                        <div className="space-y-0.5">
                            {extraLinks.map(({ href, label, Icon }) => {
                                const active = currentUrl.startsWith(href);
                                return (
                                    <Link
                                        key={href}
                                        href={href}
                                        onClick={() => dispatch(setAdminSidebarOpen(false))}
                                        title={label}
                                        className={`group flex items-center gap-3 px-4 py-2.5 text-[13px] border-l-4 transition-all duration-150 ${
                                            active
                                                ? 'bg-[#04311b] border-[#d9f99d] text-[#d9f99d] font-semibold'
                                                : 'border-transparent text-emerald-100/80 font-medium hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        <div
                                            className={`shrink-0 ${
                                                active
                                                    ? 'text-[#d9f99d]'
                                                    : 'text-emerald-200/70 group-hover:text-white'
                                            }`}
                                        >
                                            <Icon className="w-[18px] h-[18px]" />
                                        </div>
                                        {!sidebarCollapsed && <span className="truncate">{label}</span>}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </nav>

                {/* Bottom User Footer */}
                <div className="p-3 border-t border-white/10 bg-[#053b22]/70 shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="size-9 rounded-full bg-white/15 flex items-center justify-center text-white shrink-0">
                            <User className="w-4 h-4" />
                        </div>
                        {!sidebarCollapsed && (
                            <>
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-bold text-white truncate">
                                        {user?.name || 'Administrator'}
                                    </p>
                                    <p className="text-[10px] font-medium text-emerald-300/80 truncate">
                                        Admin PPDB
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setLogoutModalOpen(true)}
                                    className="p-1.5 text-emerald-200/70 hover:text-red-300 rounded-sm hover:bg-white/5 transition-colors"
                                    title="Keluar"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </aside>

            {/* Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
                {/* Clean White Top Navbar */}
                <header className="h-16 bg-white border-b border-slate-200/80 flex items-center justify-between px-4 md:px-6 z-30 shrink-0">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={handleToggleSidebar}
                            className="p-2 rounded-sm text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors focus:outline-none shrink-0"
                            aria-label="Toggle Sidebar"
                        >
                            <Menu className="w-5 h-5" />
                        </button>

                        {/* Inline Breadcrumbs like screenshot */}
                        <nav className="flex items-center gap-1.5 text-xs sm:text-sm min-w-0 truncate">
                            <Link
                                href="/admin/dashboard"
                                className="inline-flex items-center gap-1.5 text-slate-500 hover:text-emerald-700 font-medium shrink-0"
                            >
                                <Home className="w-4 h-4 text-slate-400" />
                                <span className="hidden sm:inline">Beranda</span>
                            </Link>
                            {breadcrumbs?.length > 0 ? (
                                breadcrumbs.map((b, idx) => (
                                    <React.Fragment key={idx}>
                                        <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                                        {b.url ? (
                                            <Link
                                                href={b.url}
                                                className="text-slate-500 hover:text-emerald-700 font-medium truncate"
                                            >
                                                {b.label}
                                            </Link>
                                        ) : (
                                            <span className="font-bold text-slate-800 truncate">
                                                {b.label}
                                            </span>
                                        )}
                                    </React.Fragment>
                                ))
                            ) : (
                                <>
                                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                                    <span className="font-bold text-slate-800 truncate">{title}</span>
                                </>
                            )}
                        </nav>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        {/* Status Pill */}
                        <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            <span>Portal Aktif</span>
                        </div>

                        {/* Bell Notifications */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setNotifOpen(!notifOpen);
                                    setAvatarOpen(false);
                                }}
                                className="relative p-2 rounded-sm text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors focus:outline-none"
                                aria-label="Notifikasi"
                            >
                                <Bell className="w-5 h-5" />
                                {adminNotifications?.pending_count > 0 && (
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                                )}
                            </button>

                            {notifOpen && (
                                <div className="absolute right-0 mt-2 w-80 bg-white rounded-sm shadow-xl border border-slate-200/80 py-1 z-50">
                                    <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                                        <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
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
                                                    className="flex gap-3 px-4 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-0 transition-colors"
                                                >
                                                    <div className="shrink-0 size-8 bg-amber-50 rounded-sm flex items-center justify-center text-amber-600">
                                                        <UserPlus className="w-4 h-4" />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-xs font-bold text-slate-800 truncate">
                                                            Pendaftar Baru
                                                        </p>
                                                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                                            {n.nama_lengkap}
                                                        </p>
                                                        <span className="text-[10px] font-semibold text-emerald-600 block mt-1">
                                                            {n.created_at_human}
                                                        </span>
                                                    </div>
                                                </Link>
                                            ))
                                        ) : (
                                            <div className="px-4 py-6 text-center text-slate-400">
                                                <BellOff className="w-6 h-6 mx-auto mb-1" />
                                                <p className="text-xs font-medium">Tidak ada notifikasi baru</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 text-center">
                                        <Link
                                            href="/admin/registrations"
                                            onClick={() => setNotifOpen(false)}
                                            className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 uppercase tracking-wider"
                                        >
                                            Lihat Semua Pendaftaran
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="h-6 w-px bg-slate-200 hidden sm:block" />

                        {/* Avatar Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setAvatarOpen(!avatarOpen);
                                    setNotifOpen(false);
                                }}
                                className="flex items-center gap-2.5 pl-1 cursor-pointer group select-none text-left"
                            >
                                <div className="size-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                                    <User className="w-4 h-4" />
                                </div>
                                <div className="hidden md:block leading-tight">
                                    <p className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">
                                        {user?.name || 'Administrator'}
                                    </p>
                                    <p className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1">
                                        <span className="size-1.5 rounded-full bg-emerald-500 inline-block" />
                                        ADMIN LEMBAGA
                                    </p>
                                </div>
                                <ChevronDown
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 hidden sm:block ${
                                        avatarOpen ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>

                            {avatarOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-sm shadow-xl border border-slate-200/80 py-1 z-50">
                                    <div className="px-4 py-2.5 border-b border-slate-100">
                                        <p className="text-xs font-semibold text-slate-400">Masuk sebagai</p>
                                        <p className="text-sm font-bold text-slate-800 truncate mt-0.5">
                                            {user?.name}
                                        </p>
                                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                            {user?.email}
                                        </p>
                                    </div>
                                    <div className="py-1">
                                        <Link
                                            href="/"
                                            onClick={() => setAvatarOpen(false)}
                                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            Lihat Halaman Depan
                                        </Link>
                                        <Link
                                            href="/admin/settings"
                                            onClick={() => setAvatarOpen(false)}
                                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                                        >
                                            <Settings className="w-4 h-4" />
                                            Pengaturan Sistem
                                        </Link>
                                    </div>
                                    <div className="border-t border-slate-100 py-1">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setAvatarOpen(false);
                                                setLogoutModalOpen(true);
                                            }}
                                            className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors text-left"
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
                <main className="flex-1 overflow-y-auto bg-[#f4f7f6] p-4 sm:p-6">
                    {!hidePageHeader && (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div className="flex items-center gap-3.5 min-w-0">
                                <div className="size-10 rounded-sm bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 shrink-0">
                                    {HeaderIcon ? (
                                        <HeaderIcon className="w-5 h-5" />
                                    ) : (
                                        <LayoutDashboard className="w-5 h-5" />
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <h2 className="text-xl font-extrabold text-slate-900 leading-tight truncate">
                                        {title}
                                    </h2>
                                    {subtitle && (
                                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                                            {subtitle}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {headerActions && (
                                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                                    {headerActions}
                                </div>
                            )}
                        </div>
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
