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
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-50 border border-green-100 p-2 mb-3">
                        <img src="/logo-amt.webp" alt="Logo SMK Al-Mujtama'" className="w-full h-full object-contain" />
                    </div>
                    <h1 className="text-xl font-extrabold text-green-950">Daftar Akun Baru</h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Buat akun calon siswa untuk memulai pendaftaran PPDB
                    </p>
                </div>

                <FormInput
                    type="text"
                    name="name"
                    id="name"
                    label="Nama Lengkap"
                    placeholder="Nama sesuai ijazah"
                    icon={UserPlus}
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    error={errors.name}
                    required
                    autoFocus
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput
                        type="text"
                        name="username"
                        id="username"
                        label="Username"
                        placeholder="Contoh: ahmad2026"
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
                        placeholder="nama@email.com"
                        icon={Mail}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        error={errors.email}
                        required
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        id="password"
                        label="Password"
                        placeholder="Minimal 8 karakter"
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
                        placeholder="Ulangi password"
                        icon={ShieldCheck}
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        error={errors.password_confirmation}
                        required
                        suffix={
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="text-slate-400 hover:text-green-800 transition-colors focus:outline-none flex items-center"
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
                    className="w-full bg-green-800 hover:bg-green-900 text-white py-3 rounded-lg font-bold text-sm transition-all shadow-md shadow-green-900/15 active:scale-[0.99] disabled:opacity-60 cursor-pointer mt-2"
                >
                    {processing ? 'Memproses...' : 'Buat Akun'}
                </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-500">
                    Sudah punya akun?{' '}
                    <Link
                        href="/login"
                        className="font-bold text-green-800 hover:text-green-600 transition-colors"
                    >
                        Masuk Kembali
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
