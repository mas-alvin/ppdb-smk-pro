import React from 'react';
import { usePage } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    const { appSettings } = usePage().props;
    const schoolAddress =
        appSettings?.school_address ||
        'Jl. Raya Pegantenan No.KM. 09, Tengracak, Plakpak, Kec. Pegantenan, Kabupaten Pamekasan, Jawa Timur 69361';

    return (
        <PublicLayout title="Hubungi Kami">
            {/* Hero */}
            <section className="relative py-20 overflow-hidden bg-green-900 text-white">
                <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                        backgroundImage: "url('/bg-amt.jpg')",
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center center',
                    }}
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Hubungi Kami</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Punya pertanyaan seputar PPDB atau SMK Al-Mujtama'? Tim kami siap membantu Anda.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-sm font-black text-yellow-600 uppercase tracking-[0.3em] mb-4">
                                Lokasi &amp; Kontak
                            </h2>
                            <h3 className="text-3xl font-black text-green-950 mb-8">
                                Kunjungi Sekolah Kami
                            </h3>

                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="size-14 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-green-950 mb-1">Alamat Utama</h4>
                                        <p className="text-slate-600">{schoolAddress}</p>
                                    </div>
                                </div>

                                <div className="flex gap-6">
                                    <div className="size-14 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-green-950 mb-1">
                                            Telepon &amp; WhatsApp
                                        </h4>
                                        <a
                                            href="https://wa.me/6287811156664"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-slate-600 hover:text-green-900 font-medium"
                                        >
                                            087811156664
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-6">
                                    <div className="size-14 rounded-lg bg-green-900/10 flex items-center justify-center text-green-900 shrink-0">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-green-950 mb-1">Email Resmi</h4>
                                        <p className="text-slate-600">smkalmujtama@gmail.com</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 p-6 rounded-lg bg-slate-50 border border-slate-100">
                                <h4 className="font-bold text-green-950 mb-2">Jam Pelayanan PPDB</h4>
                                <p className="text-slate-600 text-sm">Senin - Kamis: 07.30 - 11:30 WIB</p>
                                <p className="text-slate-600 text-sm">Sabtu - Ahad: 08.00 - 11.00 WIB</p>
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="absolute -inset-4 bg-linear-to-br from-green-900 to-yellow-500 opacity-20 rounded-lg blur-2xl group-hover:opacity-30 transition-opacity" />
                            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white aspect-video lg:aspect-square">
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
                </div>
            </section>
        </PublicLayout>
    );
}
