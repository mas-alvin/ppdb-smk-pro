import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import FlashToastListener from '../components/FlashToastListener';
import PublicNavbar, { PUBLIC_MENU_ITEMS } from '../components/PublicNavbar';
import PublicFooter from '../components/PublicFooter';
import MobileBottomNav from '../components/MobileBottomNav';

export default function PublicLayout({ title = "PPDB SMK Al-Mujtama'", children }) {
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
            <PublicFooter />

            <MobileBottomNav items={PUBLIC_MENU_ITEMS} isActive={isMenuActive} />
        </div>
    );
}
