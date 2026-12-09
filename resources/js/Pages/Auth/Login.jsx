import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import AuthLayout from '../../Layouts/AuthLayout';
import { FormInput } from '../../components/FormFields';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login', {
            onError: (errs) => {
                const firstErr = Object.values(errs)[0];
                if (firstErr) toast.error(firstErr);
            },
        });
    };

    return (
        <AuthLayout title="Masuk">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-50 border border-green-100 p-2 mb-3">
                        <img src="/logo-amt.webp" alt="Logo SMK Al-Mujtama'" className="w-full h-full object-contain" />
                    </div>
                    <h1 className="text-xl font-extrabold text-green-950">Masuk Akun PPDB</h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Masuk menggunakan akun Anda untuk melanjutkan pendaftaran
                    </p>
                </div>

                <FormInput
                    type="text"
                    name="email"
                    id="email"
                    label="Email atau Username"
                    placeholder="Masukkan email atau username"
                    icon={User}
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    required
                    autoFocus
                />

                <FormInput
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    id="password"
                    label="Password"
                    placeholder="Masukkan password"
                    icon={Lock}
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    required
                    suffix={
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-slate-400 hover:text-green-800 transition-colors focus:outline-none flex items-center"
                            title="Tampilkan/Sembunyikan Password"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    }
                />

                <div className="flex items-center justify-between py-1">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded border-slate-300 text-green-800 focus:ring-green-800 size-4"
                        />
                        <span className="text-xs text-slate-600 group-hover:text-green-900 transition-colors">
                            Ingat saya
                        </span>
                    </label>
                    <button
                        type="button"
                        onClick={() => toast.info('Hubungi panitia PPDB untuk reset password akun Anda.')}
                        className="text-xs font-bold text-green-800 hover:text-green-600 transition-colors"
                    >
                        Lupa Password?
                    </button>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-green-800 hover:bg-green-900 text-white py-3 rounded-lg font-bold text-sm transition-all shadow-md shadow-green-900/15 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                >
                    {processing ? 'Memproses...' : 'Masuk Sekarang'}
                </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-500">
                    Belum punya akun?{' '}
                    <Link
                        href="/register"
                        className="font-bold text-green-800 hover:text-green-600 transition-colors"
                    >
                        Daftar Akun Baru
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
