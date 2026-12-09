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
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center size-18 mb-4">
                        <img src="/logo-amt.webp" alt="Logo" className="size-18" />
                    </div>
                    <h1 className="text-lg font-black text-green-950 uppercase tracking-tighter">
                        Masuk Akun
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Masuk dengan akun anda untuk melakukan pendaftaran
                    </p>
                </div>

                <FormInput
                    type="text"
                    name="email"
                    id="email"
                    label="Email atau Username"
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
                    icon={Lock}
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    required
                    suffix={
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-slate-400 hover:text-emerald-800 transition-colors focus:outline-none flex items-center"
                            title="Tampilkan/Sembunyikan Password"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    }
                />

                <div className="flex items-center justify-between py-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded-sm border-slate-300 text-green-900 focus:ring-green-900 size-4"
                        />
                        <span className="text-xs text-slate-500 group-hover:text-green-900 transition-colors">
                            Ingat saya
                        </span>
                    </label>
                    <button
                        type="button"
                        onClick={() => toast.info('Hubungi panitia PPDB untuk reset password akun Anda.')}
                        className="text-xs font-bold text-green-900 hover:text-yellow-600 transition-colors uppercase tracking-widest"
                    >
                        Lupa Password?
                    </button>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-green-900 text-white py-4 rounded-sm font-black uppercase tracking-[0.2em] text-xs hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 active:scale-[0.98] disabled:opacity-60"
                >
                    {processing ? 'MEMPROSES...' : 'MASUK SEKARANG'}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-500">
                    Belum punya akun?
                    <Link
                        href="/register"
                        className="font-black text-green-900 hover:text-yellow-600 transition-colors uppercase tracking-widest ml-1"
                    >
                        Daftar Akun Baru
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
