import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import FlashToastListener from '../components/FlashToastListener';

export default function AuthLayout({ title = 'Masuk', children }) {
    const { appSettings, currentYear } = usePage().props;
    const academicYear = appSettings?.academic_year || '2026/2027';

    return (
        <div className="font-[family-name:var(--font-landing)] min-h-screen bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 flex flex-col items-center justify-center px-4 py-8 sm:p-6">
            <Head title={`${title} — PPDB SMK Al-Mujtama'`} />
            <FlashToastListener />

            <div className="w-full max-w-md">
                <div className="mb-4">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-green-800 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Kembali ke Beranda
                    </Link>
                </div>

                <div className="bg-white rounded-xl border border-slate-200/80 shadow-xl shadow-green-950/5 overflow-hidden">
                    <div className="h-1.5 bg-gradient-to-r from-green-800 via-emerald-500 to-green-700" />
                    <div className="p-6 sm:p-8">{children}</div>
                </div>

                <p className="text-center text-slate-400 text-xs mt-6 font-medium">
                    &copy; {currentYear || 2026} PPDB SMK Al-Mujtama' · Tahun Ajaran {academicYear}
                </p>
            </div>
        </div>
    );
}
