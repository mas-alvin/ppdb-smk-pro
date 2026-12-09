import React, { useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import { KeyRound, Trash2, User, Users } from 'lucide-react';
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
                        <div className="size-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                            <User className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-900">{row.original.name}</p>
                            <p className="text-[10px] text-slate-400">@{row.original.username}</p>
                        </div>
                    </div>
                ),
            },
            {
                accessorKey: 'email',
                header: 'Email',
                cell: ({ row }) => (
                    <span className="text-xs font-medium text-slate-600">{row.original.email}</span>
                ),
            },
            {
                accessorKey: 'created_at_formatted',
                header: 'Tanggal Daftar',
                cell: ({ row }) => (
                    <span className="px-2 py-0.5 rounded-sm bg-slate-100 text-slate-600 text-[11px] font-medium">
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
                    <div className="flex items-center justify-end gap-1">
                        <button
                            type="button"
                            onClick={() => setResetTarget(row.original)}
                            className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-sm transition-colors"
                            title="Reset Password"
                        >
                            <KeyRound className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setDeleteTarget(row.original)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-sm transition-colors"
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
        <AdminLayout
            title="Akun Siswa"
            subtitle="Kelola akun login, reset kata sandi, dan akses portal calon peserta didik"
            headerIcon={Users}
            breadcrumbs={[{ label: 'Akun Siswa' }]}
        >
            <DataTable
                title="Manajemen Akun Siswa"
                subtitle="Kelola data login dan informasi autentikasi untuk seluruh calon siswa pendaftar"
                unitLabel="Akun"
                data={users}
                columns={columns}
                searchPlaceholder="Cari nama, username, atau email siswa..."
                emptyTitle="Belum ada akun siswa"
                emptyDescription="Akun siswa akan muncul setelah mereka mendaftar di portal."
            />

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
