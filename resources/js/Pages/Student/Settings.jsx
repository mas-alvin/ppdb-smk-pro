import React from 'react';
import { useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { CheckSquare, KeyRound, Lock } from 'lucide-react';
import StudentLayout from '../../Layouts/StudentLayout';
import { FormInput } from '../../components/FormFields';

export default function Settings() {
    const { data, setData, post, processing, errors, reset } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/settings/password', {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        });
    };

    return (
        <StudentLayout title="Pengaturan Keamanan">
            {/* Hero Header Hijau */}
            <section
                className="bg-green-900 bg-cover bg-center text-white py-10 sm:py-14"
                style={{ backgroundImage: "url('/images/bg-green.webp')" }}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-3.5 py-1 text-xs font-bold mb-4">
                        <Lock className="w-4 h-4 text-yellow-400" />
                        <span>Keamanan Akun Siswa</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-2">
                        Pengaturan Keamanan
                    </h1>
                    <p className="text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto leading-relaxed">
                        Perbarui password Anda secara berkala untuk menjaga keamanan akun portal pendaftaran.
                    </p>
                </div>
            </section>

            {/* Konten Putih */}
            <section className="py-10 sm:py-12 bg-white">
                <div className="max-w-2xl px-4 sm:px-6 mx-auto">
                    <div className="bg-white rounded-lg p-6 sm:p-8 border border-slate-200 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <FormInput
                                type="password"
                                name="current_password"
                                id="current_password"
                                label="Password Saat Ini"
                                icon={KeyRound}
                                placeholder="Masukkan password saat ini..."
                                value={data.current_password}
                                onChange={(e) => setData('current_password', e.target.value)}
                                error={errors.current_password}
                                required
                            />

                            <FormInput
                                type="password"
                                name="password"
                                id="password"
                                label="Password Baru"
                                icon={Lock}
                                placeholder="Minimal 8 karakter..."
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                error={errors.password}
                                required
                            />

                            <FormInput
                                type="password"
                                name="password_confirmation"
                                id="password_confirmation"
                                label="Konfirmasi Password Baru"
                                icon={CheckSquare}
                                placeholder="Ulangi password baru..."
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                error={errors.password_confirmation}
                                required
                            />

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-green-900 text-white text-xs font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 border border-green-800 disabled:opacity-60"
                                >
                                    {processing ? 'MENYIMPAN...' : 'SIMPAN PERUBAHAN'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </StudentLayout>
    );
}
