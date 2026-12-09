import React from 'react';
import { Head } from '@inertiajs/react';
import FlashToastListener from '../components/FlashToastListener';

export default function AuthLayout({ title = 'Authentikasi', children }) {
    const currentYear = new Date().getFullYear();

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <Head title={`${title} — PPDB SMK AL-MUJTAMA'`} />
            <FlashToastListener />

            <div className="w-full max-w-md">
                <div className="bg-white rounded-sm border border-slate-100 shadow-2xl overflow-hidden">
                    <div className="h-1 bg-gradient-to-r from-green-900 via-yellow-500 to-green-900" />
                    <div className="p-8">{children}</div>
                </div>

                <p className="text-center text-slate-400 text-xs mt-8 uppercase font-bold tracking-widest">
                    &copy; {currentYear} SMK AL-MUJTAMA' — All Rights Reserved
                </p>
            </div>
        </div>
    );
}
