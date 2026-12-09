import React from 'react';
import { Link, useForm } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { BookOpen, CheckCircle, Hash } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { FormInput, FormSelect, FormTextarea } from '../../../components/FormFields';

export default function Form({ jurusan = null }) {
    const isEdit = Boolean(jurusan);

    const { data, setData, post, put, processing, errors } = useForm({
        nama_jurusan: jurusan?.nama_jurusan || '',
        kode_jurusan: jurusan?.kode_jurusan || '',
        deskripsi: jurusan?.deskripsi || '',
        is_active: jurusan ? (jurusan.is_active ? '1' : '0') : '1',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const opts = {
            onError: (errs) => {
                const msg = Object.values(errs)[0];
                if (msg) toast.error(msg);
            },
        };
        if (isEdit) {
            put(`/admin/jurusan/${jurusan.id}`, opts);
        } else {
            post('/admin/jurusan', opts);
        }
    };

    return (
        <AdminLayout
            title={isEdit ? 'Edit Jurusan' : 'Tambah Jurusan'}
            breadcrumbs={[
                { label: 'Jurusan', url: '/admin/jurusan' },
                { label: isEdit ? 'Edit' : 'Tambah' },
            ]}
        >
            <div className="max-w-2xl">
                <div className="mb-8">
                    <h2 className="text-2xl font-black text-green-950">
                        {isEdit ? 'Edit Jurusan' : 'Tambah Jurusan Baru'}
                    </h2>
                    <p className="text-slate-500 text-sm">
                        {isEdit
                            ? `Perbarui informasi kompetensi keahlian: ${jurusan.nama_jurusan}`
                            : 'Masukkan informasi kompetensi keahlian baru.'}
                    </p>
                </div>

                <div className="bg-white rounded-sm border border-slate-200/90 shadow-xs p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormInput
                                label="Nama Jurusan"
                                name="nama_jurusan"
                                placeholder="Contoh: Rekayasa Perangkat Lunak"
                                value={data.nama_jurusan}
                                onChange={(e) => setData('nama_jurusan', e.target.value)}
                                error={errors.nama_jurusan}
                                icon={BookOpen}
                                required
                            />
                            <FormInput
                                label="Kode Jurusan"
                                name="kode_jurusan"
                                placeholder="Contoh: RPL"
                                value={data.kode_jurusan}
                                onChange={(e) => setData('kode_jurusan', e.target.value)}
                                error={errors.kode_jurusan}
                                icon={Hash}
                                required
                            />
                        </div>

                        <FormTextarea
                            label="Deskripsi"
                            name="deskripsi"
                            rows={4}
                            placeholder="Masukkan deskripsi jurusan..."
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                            error={errors.deskripsi}
                        />

                        <FormSelect
                            label="Status"
                            name="is_active"
                            options={[
                                { value: '1', label: 'Aktif' },
                                { value: '0', label: 'Non-Aktif' },
                            ]}
                            value={data.is_active}
                            onChange={(e) => setData('is_active', e.target.value)}
                            error={errors.is_active}
                            icon={CheckCircle}
                            required
                        />

                        <div className="pt-6 border-t border-slate-100 flex gap-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-8 py-3 bg-emerald-900 text-white font-black rounded-sm shadow-xl shadow-emerald-900/20 hover:bg-emerald-800 transition-all disabled:opacity-60"
                            >
                                {isEdit ? 'SIMPAN PERUBAHAN' : 'SIMPAN JURUSAN'}
                            </button>
                            <Link
                                href="/admin/jurusan"
                                className="px-8 py-3 bg-slate-100 text-slate-600 font-black rounded-sm hover:bg-slate-200 transition-all"
                            >
                                BATAL
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
