import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { AtSign, Eye, EyeOff, Lock, Mail, ShieldCheck, UserPlus } from 'lucide-react';
import AuthLayout from '../../Layouts/AuthLayout';
import { FormInput } from '../../components/FormFields';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/register', {
            onError: (errs) => {
                const firstErr = Object.values(errs)[0];
                if (firstErr) toast.error(firstErr);
            },
        });
    };

    return (
        <AuthLayout title="Daftar">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center size-18 mb-4">
                        <img src="/logo-amt.webp" alt="Logo" className="size-18" />
                    </div>
                    <h1 className="text-lg font-black text-green-950 uppercase tracking-tighter">
                        Daftar Akun
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Daftarkan akun anda untuk melakukan pendaftaran
                    </p>
                </div>

                <FormInput
                    type="text"
                    name="name"
                    id="name"
                    label="Nama Lengkap"
                    icon={UserPlus}
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    error={errors.name}
                    required
                />

                <FormInput
                    type="text"
                    name="username"
                    id="username"
                    label="Username"
                    icon={AtSign}
                    value={data.username}
                    onChange={(e) => setData('username', e.target.value)}
                    error={errors.username}
                    required
                />

                <FormInput
                    type="email"
                    name="email"
                    id="email"
                    label="Alamat Email"
                    icon={Mail}
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        }
                    />

                    <FormInput
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="password_confirmation"
                        id="password_confirmation"
                        label="Konfirmasi Password"
                        icon={ShieldCheck}
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        error={errors.password_confirmation}
                        required
                        suffix={
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="text-slate-400 hover:text-emerald-800 transition-colors focus:outline-none flex items-center"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="w-4 h-4" />
                                ) : (
                                    <Eye className="w-4 h-4" />
                                )}
                            </button>
                        }
                    />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-green-900 text-white py-4 rounded-sm font-black uppercase tracking-[0.2em] text-xs hover:bg-green-800 transition-all shadow-xl shadow-green-900/20 active:scale-[0.98] disabled:opacity-60"
                >
                    {processing ? 'MEMPROSES...' : 'Buat Akun'}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-500">
                    Sudah punya akun?
                    <Link
                        href="/login"
                        className="font-black text-green-900 hover:text-yellow-600 transition-colors uppercase tracking-widest ml-1"
                    >
                        Masuk Kembali
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
