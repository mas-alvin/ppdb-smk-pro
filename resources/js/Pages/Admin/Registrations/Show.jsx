import React, { useEffect, useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import {
    AlertTriangle,
    CheckCircle,
    Clock,
    Database,
    ExternalLink,
    RefreshCw,
    School,
    UserCheck,
    X,
    XCircle,
} from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { setActiveDetailTab } from '../../../store/slices/uiSlice';

export default function Show({ registration, documentTypes = {} }) {
    const { flash } = usePage().props;
    const dispatch = useDispatch();
    const tab = useSelector((state) => state.ui.activeDetailTab);
    const [rejectModalOpen, setRejectModalOpen] = useState(false);

    useEffect(() => {
        if (flash?.active_tab) {
            dispatch(setActiveDetailTab(flash.active_tab));
        }
    }, [flash, dispatch]);

    const handleApproveRegistration = () => {
        router.patch(
            `/admin/registrations/${registration.id}/status`,
            { status: 'verified' },
            { preserveScroll: true }
        );
    };

    const handleRejectRegistration = () => {
        router.patch(
            `/admin/registrations/${registration.id}/status`,
            { status: 'rejected' },
            {
                preserveScroll: true,
                onSuccess: () => setRejectModalOpen(false),
            }
        );
    };

    const handlePromote = () => {
        router.post(`/admin/registrations/${registration.id}/promote`, {}, { preserveScroll: true });
    };

    const handleDocStatus = (docId, status) => {
        router.patch(
            `/admin/documents/${docId}/status`,
            { status },
            { preserveScroll: true }
        );
    };

    const docsMap = registration.documents || {};

    return (
        <AdminLayout
            title="Detail Pendaftar"
            subtitle={`Rincian biodata dan verifikasi berkas untuk ${registration.nama_lengkap}`}
            headerIcon={UserCheck}
            breadcrumbs={[
                { label: 'Pendaftaran', url: '/admin/registrations' },
                { label: 'Detail Siswa' },
            ]}
        >
            <div className="space-y-4 md:space-y-6">
                {/* Header Detail */}
                <div className="bg-emerald-900 rounded-sm p-4 sm:p-6 md:p-8 text-white relative overflow-hidden shadow-sm">
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                            <div className="size-16 sm:size-20 shrink-0 rounded-sm bg-yellow-500 text-green-950 flex items-center justify-center font-black text-2xl sm:text-3xl shadow-xl shadow-yellow-500/20">
                                {registration.nama_lengkap?.charAt(0)?.toUpperCase() || '?'}
                            </div>
                            <div className="space-y-1.5 w-full">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight">
                                        {registration.nama_lengkap}
                                    </h2>
                                    <span className="px-2 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-widest bg-emerald-800 text-emerald-100 border border-emerald-700">
                                        {registration.nisn}
                                    </span>

                                    {registration.status === 'verified' ? (
                                        <span className="px-2 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-widest bg-green-600 text-white border border-green-500 flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" /> Lulus / Diterima
                                        </span>
                                    ) : registration.status === 'rejected' ? (
                                        <span className="px-2 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-widest bg-red-600 text-white border border-red-500 flex items-center gap-1">
                                            <XCircle className="w-3 h-3" /> Ditolak
                                        </span>
                                    ) : (
                                        <span className="px-2 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-widest bg-yellow-500 text-green-950 border border-yellow-400 flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> Pending
                                        </span>
                                    )}

                                    {registration.is_synced_to_datacenter ? (
                                        <span className="px-2 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-widest bg-emerald-500 text-white border border-emerald-400 flex items-center gap-1">
                                            <Database className="w-3 h-3" /> Tersinkron
                                        </span>
                                    ) : (
                                        <span className="px-2 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-widest bg-slate-700 text-slate-300 border border-slate-600 flex items-center gap-1">
                                            <RefreshCw className="w-3 h-3" /> Belum Sinkron
                                        </span>
                                    )}
                                </div>

                                <p className="text-emerald-100/70 font-medium text-xs sm:text-sm flex items-center gap-2 flex-wrap">
                                    <School className="w-4 h-4 shrink-0" />
                                    <span>
                                        Asal Sekolah:{' '}
                                        <strong className="text-white uppercase tracking-tight">
                                            {registration.asal_sekolah}
                                        </strong>
                                    </span>
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full lg:w-auto border-t border-emerald-800/60 lg:border-none pt-4 lg:pt-0">
                            {registration.status === 'pending' && (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleApproveRegistration}
                                        className="w-full sm:w-auto justify-center px-4 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-green-950 font-black text-xs sm:text-sm rounded-sm transition-all shadow-lg shadow-yellow-500/20 flex items-center gap-2 active:scale-95"
                                    >
                                        <CheckCircle className="w-4 h-4" /> TERIMA PENDAFTARAN
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRejectModalOpen(true)}
                                        className="w-full sm:w-auto justify-center px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white font-black text-xs sm:text-sm rounded-sm transition-all shadow-lg shadow-red-600/20 flex items-center gap-2 active:scale-95"
                                    >
                                        <XCircle className="w-4 h-4" /> TOLAK PENDAFTARAN
                                    </button>
                                </>
                            )}

                            {registration.status === 'verified' && !registration.is_synced_to_datacenter && (
                                <button
                                    type="button"
                                    onClick={handlePromote}
                                    className="w-full sm:w-auto justify-center px-4 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-green-950 font-black text-xs sm:text-sm rounded-sm transition-all shadow-lg shadow-yellow-500/20 flex items-center gap-2 active:scale-95"
                                >
                                    <RefreshCw className="w-4 h-4" /> SINKRONKAN KE DATA CENTER
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <div className="w-full overflow-x-auto">
                    <div className="flex gap-2 p-1 bg-slate-100 rounded-sm border border-slate-200 min-w-max">
                        {[
                            ['identitas', 'IDENTITAS'],
                            ['orangtua', 'ORANG TUA'],
                            ['periodik', 'PERIODIK'],
                            ['prestasi', 'PRESTASI'],
                            ['sekolah', 'SEKOLAH'],
                            ['dokumen', 'DOKUMEN'],
                        ].map(([key, label]) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => dispatch(setActiveDetailTab(key))}
                                className={`px-4 sm:px-6 py-2 text-[11px] sm:text-xs font-black uppercase tracking-widest transition-all rounded-sm ${
                                    tab === key
                                        ? 'bg-white text-green-900 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-700'
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                {tab === 'identitas' && (
                    <div className="bg-white p-5 sm:p-8 rounded-sm border border-slate-100 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Nama Lengkap
                            </p>
                            <p className="text-sm font-black text-slate-800 mt-1 uppercase">
                                {registration.nama_lengkap}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                NISN
                            </p>
                            <p className="text-sm font-black text-slate-800 mt-1">{registration.nisn}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                NIK
                            </p>
                            <p className="text-sm font-black text-slate-800 mt-1">{registration.nik}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Tempat, Tgl Lahir
                            </p>
                            <p className="text-sm font-black text-slate-800 mt-1 uppercase">
                                {registration.tempat_lahir}, {registration.tanggal_lahir}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Jenis Kelamin
                            </p>
                            <p className="text-sm font-black text-slate-800 mt-1 uppercase">
                                {registration.jenis_kelamin === 'L' ? 'LAKI-LAKI' : 'PEREMPUAN'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Agama
                            </p>
                            <p className="text-sm font-black text-slate-800 mt-1 uppercase">
                                {registration.agama}
                            </p>
                        </div>
                        <div className="sm:col-span-2 md:col-span-3">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Alamat
                            </p>
                            <p className="text-sm font-black text-slate-800 mt-1 uppercase leading-relaxed">
                                {registration.alamat} RT {registration.rt} RW {registration.rw}, Kel.{' '}
                                {registration.kelurahan}, Kec. {registration.kecamatan},{' '}
                                {registration.kode_pos}
                            </p>
                        </div>
                    </div>
                )}

                {tab === 'orangtua' && (
                    <div className="bg-white p-5 sm:p-8 rounded-sm border border-slate-100 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        {[
                            { title: 'Data Ayah', prefix: 'ayah' },
                            { title: 'Data Ibu', prefix: 'ibu' },
                        ].map(({ title, prefix }) => (
                            <div key={prefix} className="space-y-4 sm:space-y-6">
                                <h4 className="text-xs font-black text-green-900 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">
                                    {title}
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Nama
                                        </p>
                                        <p className="text-sm font-black text-slate-800 uppercase">
                                            {registration[`${prefix}_nama`]}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            NIK
                                        </p>
                                        <p className="text-sm font-black text-slate-800 uppercase">
                                            {registration[`${prefix}_nik`]}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Pendidikan
                                        </p>
                                        <p className="text-sm font-black text-slate-800 uppercase">
                                            {registration[`${prefix}_pendidikan`]}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Pekerjaan
                                        </p>
                                        <p className="text-sm font-black text-slate-800 uppercase">
                                            {registration[`${prefix}_pekerjaan`]}
                                        </p>
                                    </div>
                                    <div className="sm:col-span-2">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Penghasilan
                                        </p>
                                        <p className="text-sm font-black text-slate-800 uppercase">
                                            {registration[`${prefix}_penghasilan`]}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {tab === 'periodik' && (
                    <div className="bg-white p-5 sm:p-8 rounded-sm border border-slate-100 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Tinggi Badan
                            </p>
                            <p className="text-lg sm:text-xl font-black text-slate-800">
                                {registration.tinggi_badan} cm
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Berat Badan
                            </p>
                            <p className="text-lg sm:text-xl font-black text-slate-800">
                                {registration.berat_badan} kg
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Lingkar Kepala
                            </p>
                            <p className="text-lg sm:text-xl font-black text-slate-800">
                                {registration.lingkar_kepala} cm
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Jumlah Saudara
                            </p>
                            <p className="text-lg sm:text-xl font-black text-slate-800">
                                {registration.jumlah_saudara}
                            </p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Jarak ke Sekolah
                            </p>
                            <p className="text-sm font-black text-slate-800">
                                {registration.jarak_sekolah} KM
                            </p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Waktu Tempuh
                            </p>
                            <p className="text-sm font-black text-slate-800">
                                {registration.waktu_jam} jam {registration.waktu_menit} menit
                            </p>
                        </div>
                    </div>
                )}

                {tab === 'prestasi' && (
                    <div className="bg-white p-5 sm:p-8 rounded-sm border border-slate-100 shadow-sm">
                        {registration.prestasi_nama ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Nama Prestasi
                                    </p>
                                    <p className="text-sm font-black text-slate-800 uppercase">
                                        {registration.prestasi_nama}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Jenis
                                    </p>
                                    <p className="text-sm font-black text-slate-800 uppercase">
                                        {registration.prestasi_jenis}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Tingkat
                                    </p>
                                    <p className="text-sm font-black text-slate-800 uppercase">
                                        {registration.prestasi_tingkat}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Tahun
                                    </p>
                                    <p className="text-sm font-black text-slate-800 uppercase">
                                        {registration.prestasi_tahun}
                                    </p>
                                </div>
                                <div className="sm:col-span-2">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Penyelenggara
                                    </p>
                                    <p className="text-sm font-black text-slate-800 uppercase">
                                        {registration.prestasi_penyelenggara}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-12 text-slate-400 italic text-sm">
                                Tidak ada data prestasi yang diunggah.
                            </div>
                        )}
                    </div>
                )}

                {tab === 'sekolah' && (
                    <div className="bg-white p-5 sm:p-8 rounded-sm border border-slate-100 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Asal Sekolah
                            </p>
                            <p className="text-lg sm:text-xl font-black text-slate-800 uppercase">
                                {registration.asal_sekolah}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                No UN / Ijazah
                            </p>
                            <p className="text-sm font-black text-slate-800 uppercase">
                                {registration.no_un || '-'} / {registration.no_ijazah || '-'}
                            </p>
                        </div>
                        <div className="sm:col-span-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Jurusan Pilihan
                            </p>
                            <p className="text-xl sm:text-2xl font-black text-green-900 uppercase mt-2">
                                {registration.jurusan_name}
                            </p>
                        </div>
                    </div>
                )}

                {tab === 'dokumen' && (
                    <div className="bg-white p-5 sm:p-8 rounded-sm border border-slate-100 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {Object.entries(documentTypes).map(([type, label]) => {
                            const doc = docsMap[type];
                            return (
                                <div
                                    key={type}
                                    className={`p-4 rounded-sm border flex flex-col justify-between ${
                                        doc
                                            ? 'border-emerald-100 bg-emerald-50/30'
                                            : 'border-slate-100 bg-slate-50'
                                    }`}
                                >
                                    <div className="flex justify-between items-start gap-2 mb-3">
                                        <div className="space-y-1">
                                            <p className="text-xs font-black text-slate-700 uppercase tracking-tight leading-tight">
                                                {label}
                                            </p>
                                            {doc ? (
                                                <p
                                                    className={`text-[10px] font-bold uppercase tracking-widest ${
                                                        doc.status === 'verified'
                                                            ? 'text-emerald-600'
                                                            : doc.status === 'rejected'
                                                              ? 'text-red-500'
                                                              : 'text-yellow-600'
                                                    }`}
                                                >
                                                    STATUS: {doc.status}
                                                </p>
                                            ) : (
                                                <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">
                                                    BELUM DIUNGGAH
                                                </p>
                                            )}
                                        </div>
                                        {doc && (
                                            <a
                                                href={doc.file_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-2 bg-white text-emerald-600 rounded-sm shadow-sm hover:bg-emerald-600 hover:text-white transition-all shrink-0"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>

                                    {doc && doc.status === 'pending' && (
                                        <div className="flex gap-2 mt-auto pt-4 border-t border-emerald-100">
                                            <button
                                                type="button"
                                                onClick={() => handleDocStatus(doc.id, 'verified')}
                                                className="flex-1 py-2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-sm hover:bg-emerald-700 transition-all text-center"
                                            >
                                                TERIMA
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDocStatus(doc.id, 'rejected')}
                                                className="flex-1 py-2 bg-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-sm hover:bg-red-200 transition-all text-center"
                                            >
                                                TOLAK
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Reject Confirmation Modal */}
            {rejectModalOpen && (
                <div
                    className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
                    onClick={() => setRejectModalOpen(false)}
                >
                    <div
                        className="bg-white rounded-sm shadow-2xl w-full max-w-md overflow-hidden border border-red-100 mx-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-5 py-4 border-b border-red-50 bg-red-50/50 flex items-center justify-between">
                            <h3 className="text-xs sm:text-sm font-black text-red-700 uppercase tracking-widest flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4" /> Konfirmasi Penolakan
                            </h3>
                            <button
                                type="button"
                                onClick={() => setRejectModalOpen(false)}
                                className="text-red-400 hover:text-red-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-5 space-y-4">
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Apakah Anda yakin ingin menolak pendaftaran calon siswa{' '}
                                <strong className="text-slate-800 uppercase">
                                    {registration.nama_lengkap}
                                </strong>
                                ?
                            </p>
                            <p className="text-xs text-red-500 bg-red-50 p-3 rounded-sm font-medium">
                                Calon siswa yang ditolak hanya akan disimpan sebagai riwayat di sistem PPDB dan tidak akan disinkronkan ke Data Center.
                            </p>
                        </div>

                        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-end gap-2.5">
                            <button
                                type="button"
                                onClick={() => setRejectModalOpen(false)}
                                className="px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-slate-700 text-center"
                            >
                                BATAL
                            </button>
                            <button
                                type="button"
                                onClick={handleRejectRegistration}
                                className="px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white font-black text-xs rounded-sm uppercase tracking-wider transition-all shadow-md"
                            >
                                YA, TOLAK PENDAFTARAN
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
