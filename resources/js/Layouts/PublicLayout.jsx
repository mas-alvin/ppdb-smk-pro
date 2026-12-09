import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Camera, Heart, PlaySquare } from 'lucide-react';
import FlashToastListener from '../components/FlashToastListener';
import PublicNavbar from '../components/PublicNavbar';

export default function PublicLayout({ title = "PPDB SMK Al-Mujtama'", children }) {
    const currentYear = new Date().getFullYear();

    return (
        <div className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
            <Head title={title} />
            <FlashToastListener />

            <PublicNavbar />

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
                                <li><Link href="/profile" className="hover:text-white transition-colors">Profile Sekolah</Link></li>
                                <li><Link href="/kontak" className="hover:text-white transition-colors">Kontak</Link></li>
                                <li><Link href="/informasi" className="hover:text-white transition-colors">Informasi</Link></li>
                                <li><Link href="/brosur" className="hover:text-white transition-colors">Brosur</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h5 className="text-lg font-bold mb-8 text-yellow-500">Tautan Penting</h5>
                            <ul className="space-y-4 text-white/60">
                                <li><Link href="/login" className="hover:text-white transition-colors">Masuk Portal</Link></li>
                                <li><Link href="/register" className="hover:text-white transition-colors">Daftar Akun Baru</Link></li>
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
