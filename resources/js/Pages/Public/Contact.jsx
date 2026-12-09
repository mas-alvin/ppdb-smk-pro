import React from 'react';
import { usePage } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    const { appSettings } = usePage().props;
    const schoolAddress =
        appSettings?.school_address ||
        'Jl. Raya Pegantenan No.KM. 09, Tengracak, Plakpak, Kec. Pegantenan, Kabupaten Pamekasan, Jawa Timur 69361';

    return (
        <PublicLayout title="Hubungi Kami">
            {/* Hero Header */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-14 sm:py-20"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                        <Phone className="w-4 h-4 text-yellow-400" />
                        <span>Layanan Informasi · Panitia PPDB</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                        Hubungi Kami
                    </h1>
                    <p className="text-sm sm:text-lg text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Punya pertanyaan seputar PPDB atau SMK Al-Mujtama'? Tim panitia kami siap membantu Anda.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-12 sm:py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="bg-white rounded-lg p-5 sm:p-8 md:p-10 shadow-lg border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <div className="min-w-0">
                            <p className="text-xs font-extrabold text-green-700 uppercase tracking-[0.25em] mb-2">
                                Lokasi &amp; Kontak
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-green-950 mb-6">
                                Kunjungi Sekolah Kami
                            </h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="size-12 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-extrabold text-green-950 mb-1">Alamat Utama</h3>
                                        <p className="text-sm text-slate-600 break-words">{schoolAddress}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="size-12 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-extrabold text-green-950 mb-1">
                                            Telepon &amp; WhatsApp
                                        </h3>
                                        <a
                                            href="https://wa.me/6287811156664"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm text-green-800 font-bold hover:underline"
                                        >
                                            0878-1115-6664
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="size-12 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-extrabold text-green-950 mb-1">Email Resmi</h3>
                                        <p className="text-sm text-slate-600 break-all">
                                            smkalmujtama@gmail.com
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 p-5 rounded-lg bg-emerald-50/70 border border-emerald-100 flex gap-3.5 items-start">
                                <Clock className="w-5 h-5 text-green-800 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-extrabold text-green-950 mb-1">
                                        Jam Pelayanan PPDB
                                    </h4>
                                    <p className="text-slate-600 text-sm">Senin - Kamis: 07.30 - 11.30 WIB</p>
                                    <p className="text-slate-600 text-sm">Sabtu - Ahad: 08.00 - 11.00 WIB</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-lg overflow-hidden shadow-lg border border-slate-200 h-64 sm:h-80 lg:h-[380px]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d989.8239220694884!2d113.47735938333!3d-7.091683052537438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd9d41a55555555%3A0x742aae086b15ec3f!2sPondok%20Pesantren%20Al%20-%20Mujtama&#39;!5e0!3m2!1sid!2sid!4v1779071442995!5m2!1sid!2sid"
                                width="600"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-full"
                                title="Lokasi SMK Al-Mujtama'"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
