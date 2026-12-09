import React, { useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import { KeyRound, Trash2 } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import DataTable from '../../../components/DataTable';
import ConfirmModal from '../../../components/ConfirmModal';

export default function Index({ users = [] }) {
    const [resetTarget, setResetTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const handleResetPassword = () => {
        if (!resetTarget) return;
        router.post(
            `/admin/portal-users/${resetTarget.id}/reset-password`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setResetTarget(null),
            }
        );
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/admin/portal-users/${deleteTarget.id}`, {
            preserveScroll: true,
            onFinish: () => setDeleteTarget(null),
        });
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'name',
                header: 'Nama Pengguna',
                cell: ({ row }) => (
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-sm bg-green-900 flex items-center justify-center text-white font-black text-xs shadow-lg shadow-green-900/20 uppercase shrink-0">
                            {row.original.name?.charAt(0) || '?'}
                        </div>
                        <div>
                            <p className="text-sm font-black text-green-950 uppercase tracking-tight">
                                {row.original.name}
                            </p>
                            <p className="text-[10px] text-slate-400 font-bold">
                                @{row.original.username}
                            </p>
                        </div>
                    </div>
                ),
            },
            {
                accessorKey: 'email',
                header: 'Email',
                cell: ({ row }) => (
                    <span className="text-sm font-medium text-slate-600">{row.original.email}</span>
                ),
            },
            {
                accessorKey: 'created_at_formatted',
                header: 'Tanggal Daftar',
                cell: ({ row }) => (
                    <span className="text-sm font-medium text-slate-400">
                        {row.original.created_at_formatted}
                    </span>
                ),
            },
            {
                id: 'actions',
                header: 'Aksi',
                enableSorting: false,
                meta: { align: 'right' },
                cell: ({ row }) => (
                    <div className="flex items-center justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setResetTarget(row.original)}
                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-sm transition-all"
                            title="Reset Password"
                        >
                            <KeyRound className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setDeleteTarget(row.original)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-sm transition-all"
                            title="Hapus Akun"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                ),
            },
        ],
        []
    );

    return (
        <AdminLayout title="Akun Siswa" breadcrumbs={[{ label: 'Akun Siswa' }]}>
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-black text-green-950 uppercase tracking-tight">
                            Manajemen Akun Siswa
                        </h2>
                        <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                            Kelola data login dan informasi autentikasi untuk seluruh calon siswa pendaftar.
                        </p>
                    </div>
                    <div className="px-4 py-2 bg-slate-50 rounded-sm border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">
                            Total Akun
                        </p>
                        <p className="text-xl font-black text-green-900 text-center">{users.length}</p>
                    </div>
                </div>

                <DataTable
                    data={users}
                    columns={columns}
                    searchPlaceholder="Cari nama, username, atau email siswa..."
                    emptyTitle="Belum ada akun siswa"
                    emptyDescription="Akun siswa akan muncul setelah mereka mendaftar di portal."
                />
            </div>

            <ConfirmModal
                open={Boolean(resetTarget)}
                title="Reset Password"
                message={`Apakah Anda yakin ingin mereset password untuk siswa "${resetTarget?.name}" menjadi "password123"?`}
                confirmText="Ya, Reset!"
                variant="warning"
                onConfirm={handleResetPassword}
                onClose={() => setResetTarget(null)}
            />

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Hapus Akun Siswa"
                message={`Apakah Anda yakin ingin menghapus akun siswa "${deleteTarget?.name}"? Semua berkas dan pendaftaran siswa akan ikut dihapus secara permanen.`}
                confirmText="Ya, Hapus"
                variant="danger"
                onConfirm={handleDelete}
                onClose={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
