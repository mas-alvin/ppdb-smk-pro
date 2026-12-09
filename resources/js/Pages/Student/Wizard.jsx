import React, { useEffect, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
    ArrowLeft,
    ArrowRight,
    Award,
    BookOpen,
    Briefcase,
    Building,
    Calendar,
    CalendarOff,
    Check,
    CheckCircle,
    Clock,
    CreditCard,
    FileText,
    Globe,
    GraduationCap,
    Hash,
    Heart,
    Home,
    IdCard,
    Info,
    LayoutDashboard,
    ListTodo,
    Mail,
    Map as MapIcon,
    MapPin,
    Milestone,
    Printer,
    Rocket,
    Ruler,
    School,
    Smartphone,
    Timer,
    Trophy,
    User,
    Users,
    Users2,
    FileDown,
    Phone,
    Banknote,
    BarChart,
} from 'lucide-react';
import StudentLayout from '../../Layouts/StudentLayout';
import ConfirmModal from '../../components/ConfirmModal';
import { FormInput, FormSelect } from '../../components/FormFields';
import {
    initUserDefaults,
    resetWizard,
    setStep,
    setSummaryTab,
    updateField,
} from '../../store/slices/registrationWizardSlice';

const STEPS = [
    { id: 1, title: 'Identitas', subtitle: 'Data Pribadi & Alamat' },
    { id: 2, title: 'Orang Tua', subtitle: 'Ayah, Ibu & Wali' },
    { id: 3, title: 'Periodik', subtitle: 'Fisik & Perjalanan' },
    { id: 4, title: 'Prestasi', subtitle: 'Kesejahteraan & Lomba' },
    { id: 5, title: 'Sekolah', subtitle: 'Asal Sekolah & Kirim' },
];

const PENDIDIKAN_OPTIONS = [
    { value: 'SD', label: 'SD / Sederajat' },
    { value: 'SMP', label: 'SMP / Sederajat' },
    { value: 'SMA', label: 'SMA / Sederajat' },
    { value: 'D3', label: 'D3' },
    { value: 'S1', label: 'S1 / D4' },
    { value: 'S2', label: 'S2' },
    { value: 'S3', label: 'S3' },
    { value: 'Lainnya', label: 'Tidak Sekolah' },
];

const PENGHASILAN_OPTIONS = [
    { value: '<500', label: '< Rp 500.000' },
    { value: '500-1juta', label: 'Rp 500.000 - 1.000.000' },
    { value: '1juta-2juta', label: 'Rp 1.000.000 - 2.000.000' },
    { value: '2juta-5juta', label: 'Rp 2.000.000 - 5.000.000' },
    { value: '5juta-20juta', label: 'Rp 5.000.000 - 20.000.000' },
    { value: '>20juta', label: '> Rp 20.000.000' },
];

function SummaryItem({ label, value, highlight = false }) {
    return (
        <div>
            <dt className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</dt>
            <dd
                className={`text-sm font-bold mt-1 ${
                    highlight ? 'text-green-900 font-black uppercase' : 'text-slate-800'
                }`}
            >
                {value || '-'}
            </dd>
        </div>
    );
}

export default function Wizard({ registration = null, jurusans = [], activeWave = null }) {
    const { auth, errors: serverErrors = {} } = usePage().props;
    const user = auth?.user;
    const dispatch = useDispatch();

    const step = useSelector((state) => state.registrationWizard.step);
    const summaryTab = useSelector((state) => state.registrationWizard.summaryTab);
    const formData = useSelector((state) => state.registrationWizard.formData);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (user && !registration) {
            dispatch(
                initUserDefaults({
                    userId: user.id,
                    name: user.name,
                    email: user.email,
                })
            );
        }
    }, [user, registration, dispatch]);

    const handleChange = (name) => (e) => {
        dispatch(updateField({ name, value: e.target.value }));
    };

    const validateStep = (stepNumber) => {
        const missing = [];
        const req = (val, label) => {
            if (val === undefined || val === null || String(val).trim() === '') {
                missing.push(`${label} wajib diisi.`);
                return false;
            }
            return true;
        };

        if (stepNumber === 1) {
            req(formData.jurusan_id, 'Pilihan Jurusan');
            req(formData.nama_lengkap, 'Nama Lengkap');
            req(formData.jenis_kelamin, 'Jenis Kelamin');
            if (req(formData.nisn, 'NISN') && String(formData.nisn).trim().length !== 10) {
                missing.push('NISN harus tepat 10 digit angka.');
            }
            if (req(formData.nik, 'NIK') && String(formData.nik).trim().length !== 16) {
                missing.push('NIK harus tepat 16 digit angka.');
            }
            if (req(formData.no_kk, 'No Kartu Keluarga') && String(formData.no_kk).trim().length !== 16) {
                missing.push('No Kartu Keluarga harus tepat 16 digit angka.');
            }
            req(formData.tempat_lahir, 'Tempat Lahir');
            req(formData.tanggal_lahir, 'Tanggal Lahir');
            req(formData.no_akta, 'No. Akta Lahir');
            req(formData.agama, 'Agama');
            req(formData.kewarganegaraan, 'Kewarganegaraan');
            req(formData.alamat, 'Alamat / Jalan');
            req(formData.rt, 'RT');
            req(formData.rw, 'RW');
            req(formData.kelurahan, 'Kelurahan');
            req(formData.kecamatan, 'Kecamatan');
            req(formData.kode_pos, 'Kode Pos');
            req(formData.no_hp, 'Nomor HP / WhatsApp');
            if (req(formData.email, 'Email Aktif')) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(String(formData.email).trim())) {
                    missing.push('Format Email Aktif tidak valid.');
                }
            }
        } else if (stepNumber === 2) {
            for (const [prefix, label] of [
                ['ayah', 'Ayah Kandung'],
                ['ibu', 'Ibu Kandung'],
            ]) {
                req(formData[`${prefix}_nama`], `Nama Lengkap ${label}`);
                if (
                    req(formData[`${prefix}_nik`], `NIK ${label}`) &&
                    String(formData[`${prefix}_nik`]).trim().length !== 16
                ) {
                    missing.push(`NIK ${label} harus tepat 16 digit angka.`);
                }
                req(formData[`${prefix}_tahun_lahir`], `Tahun Lahir ${label}`);
                req(formData[`${prefix}_pendidikan`], `Pendidikan ${label}`);
                req(formData[`${prefix}_pekerjaan`], `Pekerjaan ${label}`);
                req(formData[`${prefix}_penghasilan`], `Penghasilan ${label}`);
            }
            if (formData.wali_nik && String(formData.wali_nik).trim().length !== 16) {
                missing.push('NIK Wali harus tepat 16 digit angka.');
            }
        } else if (stepNumber === 3) {
            req(formData.tinggi_badan, 'Tinggi Badan');
            req(formData.berat_badan, 'Berat Badan');
            req(formData.lingkar_kepala, 'Lingkar Kepala');
            req(formData.jarak_sekolah, 'Jarak ke Sekolah');
            req(formData.waktu_jam, 'Waktu Tempuh (Jam)');
            req(formData.waktu_menit, 'Waktu Tempuh (Menit)');
            req(formData.jumlah_saudara, 'Jumlah Saudara Kandung');
        } else if (stepNumber === 5) {
            req(formData.asal_sekolah, 'Nama Sekolah Asal');
        }

        return missing;
    };

    const handleNext = () => {
        const missing = validateStep(step);
        if (missing.length > 0) {
            toast.error(missing[0]);
            return;
        }
        dispatch(setStep(Math.min(5, step + 1)));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleOpenSubmit = (e) => {
        e.preventDefault();
        for (let s = 1; s <= 5; s++) {
            const missing = validateStep(s);
            if (missing.length > 0) {
                dispatch(setStep(s));
                toast.error(`Step ${s}: ${missing[0]}`);
                return;
            }
        }
        setConfirmOpen(true);
    };

    const handleConfirmSubmit = () => {
        setSubmitting(true);
        router.post('/pendaftaran/store', formData, {
            onSuccess: () => {
                dispatch(resetWizard());
                setConfirmOpen(false);
            },
            onError: (errs) => {
                setConfirmOpen(false);
                const firstErr = Object.values(errs)[0];
                if (firstErr) toast.error(firstErr);
            },
            onFinish: () => setSubmitting(false),
        });
    };

    const jurusanOptions = jurusans.map((j) => ({
        value: String(j.id),
        label: j.nama_jurusan,
    }));

    return (
        <StudentLayout title="Pendaftaran Siswa Baru">
            <section className="py-8 sm:py-10 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    {!registration ? (
                        <>
                            {/* Header Putih Bersih Tanpa Gambar BG */}
                            <div className="text-center pb-6 mb-8 border-b border-slate-100">
                                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-green-800 rounded-full px-3.5 py-1 text-xs font-bold mb-3">
                                    <GraduationCap className="w-4 h-4 text-green-700" />
                                    <span>Formulir PPDB Online</span>
                                </div>
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-green-950 leading-tight mb-2">
                                    Formulir Pendaftaran
                                </h1>
                                <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                                    Lengkapi data diri, orang tua, periodik, dan sekolah asal dengan teliti sesuai dokumen asli.
                                </p>
                            </div>

                            {/* Horizontal Timeline Stepper */}
                            <div className="mb-10 px-1 sm:px-6">
                                <div className="relative">
                                    {/* Garis Timeline Penghubung Horizontal */}
                                    <div
                                        aria-hidden="true"
                                        className="absolute top-5 left-[10%] right-[10%] h-0.5 bg-slate-200"
                                    >
                                        <div
                                            className="h-full bg-green-700 transition-all duration-300"
                                            style={{
                                                width: `${((step - 1) / (STEPS.length - 1)) * 100}%`,
                                            }}
                                        />
                                    </div>

                                    <ol className="relative grid grid-cols-5 gap-1.5 sm:gap-3">
                                        {STEPS.map((s) => {
                                            const active = step === s.id;
                                            const completed = step > s.id;
                                            const clickable = s.id <= step;
                                            return (
                                                <li key={s.id} className="flex flex-col items-center text-center">
                                                    <button
                                                        type="button"
                                                        disabled={!clickable}
                                                        onClick={() => {
                                                            if (clickable) dispatch(setStep(s.id));
                                                        }}
                                                        className={`flex flex-col items-center focus:outline-none ${
                                                            clickable
                                                                ? 'cursor-pointer'
                                                                : 'cursor-not-allowed'
                                                        }`}
                                                    >
                                                        <span
                                                            className={`size-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-extrabold border-2 transition-all bg-white ${
                                                                completed
                                                                    ? '!bg-green-700 border-green-700 text-white shadow-sm'
                                                                    : active
                                                                      ? 'border-green-800 text-green-900 ring-4 ring-green-100 shadow-sm'
                                                                      : 'border-slate-300 text-slate-400'
                                                            }`}
                                                        >
                                                            {completed ? (
                                                                <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                                                            ) : (
                                                                s.id
                                                            )}
                                                        </span>
                                                        <span
                                                            className={`mt-2.5 text-[11px] sm:text-xs font-extrabold tracking-tight ${
                                                                active
                                                                    ? 'text-green-950'
                                                                    : completed
                                                                      ? 'text-green-700'
                                                                      : 'text-slate-400'
                                                            }`}
                                                        >
                                                            {s.title}
                                                        </span>
                                                        <span className="hidden md:block text-[11px] text-slate-500 mt-0.5 max-w-[130px] leading-tight">
                                                            {s.subtitle}
                                                        </span>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ol>
                                </div>
                            </div>

                            {!activeWave ? (
                                <div className="bg-white rounded-lg shadow-xl border border-slate-100 p-12 text-center">
                                    <div className="size-24 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-6">
                                        <CalendarOff className="w-12 h-12" />
                                    </div>
                                    <h2 className="text-2xl font-black text-slate-900 mb-2">
                                        Pendaftaran Belum Dibuka
                                    </h2>
                                    <p className="text-slate-500 max-w-md mx-auto mb-8">
                                        Mohon maaf, saat ini belum ada gelombang pendaftaran yang dibuka atau jadwal pendaftaran telah berakhir. Silakan cek kembali secara berkala.
                                    </p>
                                    <Link
                                        href="/dashboard"
                                        className="inline-flex items-center gap-2 px-8 py-3 bg-green-900 text-white rounded-lg font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-xl shadow-green-900/20"
                                    >
                                        <ArrowLeft className="w-4 h-4" /> Kembali ke Dashboard
                                    </Link>
                                </div>
                            ) : activeWave.is_full ? (
                                <div className="bg-white rounded-lg shadow-xl border border-slate-100 p-12 text-center">
                                    <div className="size-24 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-6">
                                        <Users2 className="w-12 h-12" />
                                    </div>
                                    <h2 className="text-2xl font-black text-slate-900 mb-2">
                                        Kuota Sudah Penuh
                                    </h2>
                                    <p className="text-slate-500 max-w-md mx-auto mb-2">
                                        Mohon maaf, kuota pendaftaran untuk{' '}
                                        <strong>{activeWave.name}</strong> telah terpenuhi.
                                    </p>
                                    <p className="text-slate-400 text-sm mb-8 italic">
                                        Silakan hubungi panitia PPDB untuk informasi lebih lanjut.
                                    </p>
                                    <Link
                                        href="/dashboard"
                                        className="inline-flex items-center gap-2 px-8 py-3 bg-green-900 text-white rounded-lg font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-xl shadow-green-900/20"
                                    >
                                        <ArrowLeft className="w-4 h-4" /> Kembali ke Dashboard
                                    </Link>
                                </div>
                            ) : (
                                <div className="bg-white rounded-lg shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                                    <div className="bg-green-900/5 px-8 py-3 border-b border-green-900/10 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-green-900 font-bold text-sm">
                                            <Info className="w-4 h-4" />
                                            <span>Pendaftaran: {activeWave.name}</span>
                                        </div>
                                        <div className="text-xs text-slate-500">
                                            Berakhir dalam:{' '}
                                            <span className="font-bold text-green-900">
                                                {activeWave.ends_in_human}
                                            </span>
                                        </div>
                                    </div>

                                    <form onSubmit={handleOpenSubmit}>
                                        {/* STEP 1 */}
                                        {step === 1 && (
                                            <div className="p-8 space-y-8">
                                                <div>
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-10 rounded-lg bg-green-900 text-white flex items-center justify-center shadow-lg shadow-green-900/20">
                                                            <User className="w-5 h-5" />
                                                        </span>
                                                        Pilihan Jurusan &amp; Data Pribadi
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <div className="md:col-span-2">
                                                            <FormSelect
                                                                label="Pilih Jurusan / Kompetensi Keahlian"
                                                                name="jurusan_id"
                                                                options={jurusanOptions}
                                                                value={formData.jurusan_id}
                                                                onChange={handleChange('jurusan_id')}
                                                                error={serverErrors.jurusan_id}
                                                                icon={BookOpen}
                                                                required
                                                            />
                                                        </div>
                                                        <FormInput
                                                            label="Nama Lengkap (Sesuai Ijazah)"
                                                            name="nama_lengkap"
                                                            placeholder="Masukkan nama lengkap"
                                                            value={formData.nama_lengkap}
                                                            onChange={handleChange('nama_lengkap')}
                                                            error={serverErrors.nama_lengkap}
                                                            icon={User}
                                                            required
                                                        />
                                                        <FormSelect
                                                            label="Jenis Kelamin"
                                                            name="jenis_kelamin"
                                                            options={[
                                                                { value: 'L', label: 'Laki-laki' },
                                                                { value: 'P', label: 'Perempuan' },
                                                            ]}
                                                            value={formData.jenis_kelamin}
                                                            onChange={handleChange('jenis_kelamin')}
                                                            error={serverErrors.jenis_kelamin}
                                                            icon={Users2}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="NISN (10 Digit)"
                                                            name="nisn"
                                                            placeholder="Contoh: 0012345678"
                                                            maxLength={10}
                                                            value={formData.nisn}
                                                            onChange={handleChange('nisn')}
                                                            error={serverErrors.nisn}
                                                            icon={Hash}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="NIK (16 Digit)"
                                                            name="nik"
                                                            placeholder="Contoh: 3201234567890123"
                                                            maxLength={16}
                                                            value={formData.nik}
                                                            onChange={handleChange('nik')}
                                                            error={serverErrors.nik}
                                                            icon={IdCard}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="No Kartu Keluarga (16 Digit)"
                                                            name="no_kk"
                                                            placeholder="Contoh: 3201234567890123"
                                                            maxLength={16}
                                                            value={formData.no_kk}
                                                            onChange={handleChange('no_kk')}
                                                            error={serverErrors.no_kk}
                                                            icon={IdCard}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="Tempat Lahir"
                                                            name="tempat_lahir"
                                                            placeholder="Contoh: Jakarta"
                                                            value={formData.tempat_lahir}
                                                            onChange={handleChange('tempat_lahir')}
                                                            error={serverErrors.tempat_lahir}
                                                            icon={MapPin}
                                                            required
                                                        />
                                                        <FormInput
                                                            type="date"
                                                            label="Tanggal Lahir"
                                                            name="tanggal_lahir"
                                                            value={formData.tanggal_lahir}
                                                            onChange={handleChange('tanggal_lahir')}
                                                            error={serverErrors.tanggal_lahir}
                                                            icon={Calendar}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="No. Akta Lahir"
                                                            name="no_akta"
                                                            placeholder="Masukkan nomor akta lahir"
                                                            value={formData.no_akta}
                                                            onChange={handleChange('no_akta')}
                                                            error={serverErrors.no_akta}
                                                            icon={FileText}
                                                            required
                                                        />
                                                        <FormSelect
                                                            label="Agama"
                                                            name="agama"
                                                            options={[
                                                                { value: 'Islam', label: 'Islam' },
                                                                { value: 'Kristen', label: 'Kristen' },
                                                                { value: 'Katolik', label: 'Katolik' },
                                                                { value: 'Hindu', label: 'Hindu' },
                                                                { value: 'Budha', label: 'Budha' },
                                                                { value: 'Lainnya', label: 'Lainnya' },
                                                            ]}
                                                            value={formData.agama}
                                                            onChange={handleChange('agama')}
                                                            error={serverErrors.agama}
                                                            icon={Heart}
                                                            required
                                                        />
                                                        <FormSelect
                                                            label="Kewarganegaraan"
                                                            name="kewarganegaraan"
                                                            options={[
                                                                { value: 'WNI', label: 'WNI' },
                                                                { value: 'WNA', label: 'WNA' },
                                                            ]}
                                                            value={formData.kewarganegaraan}
                                                            onChange={handleChange('kewarganegaraan')}
                                                            error={serverErrors.kewarganegaraan}
                                                            icon={Globe}
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="pt-6 border-t border-slate-100">
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-10 rounded-lg bg-yellow-500 text-green-950 flex items-center justify-center shadow-lg shadow-yellow-500/20">
                                                            <MapPin className="w-5 h-5" />
                                                        </span>
                                                        Alamat Domisili Lengkap
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <div className="md:col-span-2">
                                                            <FormInput
                                                                label="Alamat / Jalan"
                                                                name="alamat"
                                                                placeholder="Jl. Contoh No. 123"
                                                                value={formData.alamat}
                                                                onChange={handleChange('alamat')}
                                                                error={serverErrors.alamat}
                                                                icon={Home}
                                                                required
                                                            />
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <FormInput
                                                                label="RT"
                                                                name="rt"
                                                                placeholder="00"
                                                                value={formData.rt}
                                                                onChange={handleChange('rt')}
                                                                error={serverErrors.rt}
                                                                required
                                                            />
                                                            <FormInput
                                                                label="RW"
                                                                name="rw"
                                                                placeholder="00"
                                                                value={formData.rw}
                                                                onChange={handleChange('rw')}
                                                                error={serverErrors.rw}
                                                                required
                                                            />
                                                        </div>
                                                        <FormInput
                                                            label="Dusun"
                                                            name="dusun"
                                                            placeholder="Nama Dusun"
                                                            value={formData.dusun}
                                                            onChange={handleChange('dusun')}
                                                            error={serverErrors.dusun}
                                                        />
                                                        <FormInput
                                                            label="Kelurahan"
                                                            name="kelurahan"
                                                            placeholder="Nama Kelurahan"
                                                            value={formData.kelurahan}
                                                            onChange={handleChange('kelurahan')}
                                                            error={serverErrors.kelurahan}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="Kecamatan"
                                                            name="kecamatan"
                                                            placeholder="Nama Kecamatan"
                                                            value={formData.kecamatan}
                                                            onChange={handleChange('kecamatan')}
                                                            error={serverErrors.kecamatan}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="Kode Pos"
                                                            name="kode_pos"
                                                            placeholder="67xxx"
                                                            value={formData.kode_pos}
                                                            onChange={handleChange('kode_pos')}
                                                            error={serverErrors.kode_pos}
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="pt-6 border-t border-slate-100">
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-10 rounded-lg bg-green-900 text-white flex items-center justify-center shadow-lg shadow-green-900/20">
                                                            <Phone className="w-5 h-5" />
                                                        </span>
                                                        Informasi Kontak Aktif
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <FormInput
                                                            label="Nomor HP / WhatsApp"
                                                            name="no_hp"
                                                            placeholder="08123456789"
                                                            value={formData.no_hp}
                                                            onChange={handleChange('no_hp')}
                                                            error={serverErrors.no_hp}
                                                            icon={Smartphone}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="Email Aktif"
                                                            type="email"
                                                            name="email"
                                                            placeholder="contoh@gmail.com"
                                                            value={formData.email}
                                                            onChange={handleChange('email')}
                                                            error={serverErrors.email}
                                                            icon={Mail}
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* STEP 2 */}
                                        {step === 2 && (
                                            <div className="p-8 space-y-12">
                                                {[
                                                    { prefix: 'ayah', label: 'Ayah Kandung', req: true },
                                                    { prefix: 'ibu', label: 'Ibu Kandung', req: true },
                                                    { prefix: 'wali', label: 'Wali', req: false },
                                                ].map(({ prefix, label, req }, idx) => (
                                                    <React.Fragment key={prefix}>
                                                        <div>
                                                            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                                <span className="size-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                                                    <Users className="w-4 h-4" />
                                                                </span>
                                                                Data {label} {!req && '(Opsional)'}
                                                            </h3>
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                                <div className="md:col-span-2">
                                                                    <FormInput
                                                                        label={`Nama Lengkap ${label}`}
                                                                        name={`${prefix}_nama`}
                                                                        placeholder={`Nama ${label}`}
                                                                        value={formData[`${prefix}_nama`]}
                                                                        onChange={handleChange(`${prefix}_nama`)}
                                                                        error={serverErrors[`${prefix}_nama`]}
                                                                        icon={User}
                                                                        required={req}
                                                                    />
                                                                </div>
                                                                <FormInput
                                                                    label="NIK"
                                                                    name={`${prefix}_nik`}
                                                                    placeholder="16 Digit NIK"
                                                                    maxLength={16}
                                                                    value={formData[`${prefix}_nik`]}
                                                                    onChange={handleChange(`${prefix}_nik`)}
                                                                    error={serverErrors[`${prefix}_nik`]}
                                                                    icon={IdCard}
                                                                    required={req}
                                                                />
                                                                <FormInput
                                                                    label="Tahun Lahir"
                                                                    name={`${prefix}_tahun_lahir`}
                                                                    placeholder="YYYY"
                                                                    maxLength={4}
                                                                    value={formData[`${prefix}_tahun_lahir`]}
                                                                    onChange={handleChange(`${prefix}_tahun_lahir`)}
                                                                    error={serverErrors[`${prefix}_tahun_lahir`]}
                                                                    icon={Calendar}
                                                                    required={req}
                                                                />
                                                                <FormSelect
                                                                    label="Pendidikan Terakhir"
                                                                    name={`${prefix}_pendidikan`}
                                                                    options={PENDIDIKAN_OPTIONS}
                                                                    value={formData[`${prefix}_pendidikan`]}
                                                                    onChange={handleChange(`${prefix}_pendidikan`)}
                                                                    error={serverErrors[`${prefix}_pendidikan`]}
                                                                    icon={GraduationCap}
                                                                    required={req}
                                                                />
                                                                <FormInput
                                                                    label="Pekerjaan"
                                                                    name={`${prefix}_pekerjaan`}
                                                                    placeholder="Contoh: Buruh, PNS, Wiraswasta"
                                                                    value={formData[`${prefix}_pekerjaan`]}
                                                                    onChange={handleChange(`${prefix}_pekerjaan`)}
                                                                    error={serverErrors[`${prefix}_pekerjaan`]}
                                                                    icon={Briefcase}
                                                                    required={req}
                                                                />
                                                                <FormSelect
                                                                    label="Penghasilan Bulanan"
                                                                    name={`${prefix}_penghasilan`}
                                                                    options={PENGHASILAN_OPTIONS}
                                                                    value={formData[`${prefix}_penghasilan`]}
                                                                    onChange={handleChange(`${prefix}_penghasilan`)}
                                                                    error={serverErrors[`${prefix}_penghasilan`]}
                                                                    icon={Banknote}
                                                                    required={req}
                                                                />
                                                            </div>
                                                        </div>
                                                        {idx < 2 && <div className="border-t border-slate-100" />}
                                                    </React.Fragment>
                                                ))}
                                            </div>
                                        )}

                                        {/* STEP 3 */}
                                        {step === 3 && (
                                            <div className="p-8 space-y-8">
                                                <div>
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                                            <Ruler className="w-4 h-4" />
                                                        </span>
                                                        Data Fisik
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                        <FormInput
                                                            label="Tinggi Badan (cm)"
                                                            name="tinggi_badan"
                                                            type="number"
                                                            placeholder="000"
                                                            value={formData.tinggi_badan}
                                                            onChange={handleChange('tinggi_badan')}
                                                            error={serverErrors.tinggi_badan}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="Berat Badan (kg)"
                                                            name="berat_badan"
                                                            type="number"
                                                            placeholder="00"
                                                            value={formData.berat_badan}
                                                            onChange={handleChange('berat_badan')}
                                                            error={serverErrors.berat_badan}
                                                            required
                                                        />
                                                        <FormInput
                                                            label="Lingkar Kepala (cm)"
                                                            name="lingkar_kepala"
                                                            type="number"
                                                            placeholder="00"
                                                            value={formData.lingkar_kepala}
                                                            onChange={handleChange('lingkar_kepala')}
                                                            error={serverErrors.lingkar_kepala}
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="pt-6 border-t border-slate-100">
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                                            <MapIcon className="w-4 h-4" />
                                                        </span>
                                                        Jarak &amp; Waktu Tempuh
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <FormInput
                                                            label="Jarak ke Sekolah (km)"
                                                            name="jarak_sekolah"
                                                            type="number"
                                                            step="0.1"
                                                            placeholder="Contoh: 2"
                                                            value={formData.jarak_sekolah}
                                                            onChange={handleChange('jarak_sekolah')}
                                                            error={serverErrors.jarak_sekolah}
                                                            icon={Milestone}
                                                            required
                                                        />
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <FormInput
                                                                label="Jam"
                                                                name="waktu_jam"
                                                                type="number"
                                                                placeholder="0"
                                                                value={formData.waktu_jam}
                                                                onChange={handleChange('waktu_jam')}
                                                                error={serverErrors.waktu_jam}
                                                                icon={Clock}
                                                                required
                                                            />
                                                            <FormInput
                                                                label="Menit"
                                                                name="waktu_menit"
                                                                type="number"
                                                                placeholder="30"
                                                                value={formData.waktu_menit}
                                                                onChange={handleChange('waktu_menit')}
                                                                error={serverErrors.waktu_menit}
                                                                icon={Timer}
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="pt-6 border-t border-slate-100">
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                                            <Info className="w-4 h-4" />
                                                        </span>
                                                        Informasi Lainnya
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <FormInput
                                                            label="Jumlah Saudara Kandung"
                                                            name="jumlah_saudara"
                                                            type="number"
                                                            placeholder="0"
                                                            value={formData.jumlah_saudara}
                                                            onChange={handleChange('jumlah_saudara')}
                                                            error={serverErrors.jumlah_saudara}
                                                            icon={Users2}
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* STEP 4 */}
                                        {step === 4 && (
                                            <div className="p-8 space-y-8">
                                                <div>
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                                            <Award className="w-4 h-4" />
                                                        </span>
                                                        Data Prestasi (Opsional)
                                                    </h3>
                                                    <div className="bg-slate-50 p-6 rounded-lg border border-dashed border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <FormSelect
                                                            label="Jenis Prestasi"
                                                            name="prestasi_jenis"
                                                            options={[
                                                                { value: 'Sains', label: 'Sains' },
                                                                { value: 'Seni', label: 'Seni' },
                                                                { value: 'Olahraga', label: 'Olahraga' },
                                                                { value: 'Lainnya', label: 'Lainnya' },
                                                            ]}
                                                            value={formData.prestasi_jenis}
                                                            onChange={handleChange('prestasi_jenis')}
                                                            icon={ListTodo}
                                                        />
                                                        <FormSelect
                                                            label="Tingkat"
                                                            name="prestasi_tingkat"
                                                            options={[
                                                                { value: 'Kecamatan', label: 'Kecamatan' },
                                                                { value: 'Kabupaten', label: 'Kabupaten/Kota' },
                                                                { value: 'Provinsi', label: 'Provinsi' },
                                                                { value: 'Nasional', label: 'Nasional' },
                                                                { value: 'Internasional', label: 'Internasional' },
                                                            ]}
                                                            value={formData.prestasi_tingkat}
                                                            onChange={handleChange('prestasi_tingkat')}
                                                            icon={BarChart}
                                                        />
                                                        <div className="md:col-span-2">
                                                            <FormInput
                                                                label="Nama Prestasi / Lomba"
                                                                name="prestasi_nama"
                                                                placeholder="Juara 1 Lomba Matematika"
                                                                value={formData.prestasi_nama}
                                                                onChange={handleChange('prestasi_nama')}
                                                                icon={Trophy}
                                                            />
                                                        </div>
                                                        <FormInput
                                                            label="Tahun"
                                                            name="prestasi_tahun"
                                                            placeholder="YYYY"
                                                            maxLength={4}
                                                            value={formData.prestasi_tahun}
                                                            onChange={handleChange('prestasi_tahun')}
                                                            icon={Calendar}
                                                        />
                                                        <FormInput
                                                            label="Penyelenggara"
                                                            name="prestasi_penyelenggara"
                                                            placeholder="Dinas Pendidikan"
                                                            value={formData.prestasi_penyelenggara}
                                                            onChange={handleChange('prestasi_penyelenggara')}
                                                            icon={Building}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="pt-6 border-t border-slate-100">
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                                            <Heart className="w-4 h-4" />
                                                        </span>
                                                        Program Kesejahteraan
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <FormInput
                                                            label="No. KKS (Kartu Keluarga Sejahtera)"
                                                            name="no_kks"
                                                            placeholder="Masukkan jika ada"
                                                            value={formData.no_kks}
                                                            onChange={handleChange('no_kks')}
                                                            icon={CreditCard}
                                                        />
                                                        <FormInput
                                                            label="No. PKH (Program Keluarga Harapan)"
                                                            name="no_pkh"
                                                            placeholder="Masukkan jika ada"
                                                            value={formData.no_pkh}
                                                            onChange={handleChange('no_pkh')}
                                                            icon={Users}
                                                        />
                                                        <FormInput
                                                            label="No. KIP (Kartu Indonesia Pintar)"
                                                            name="no_kip"
                                                            placeholder="Masukkan jika ada"
                                                            value={formData.no_kip}
                                                            onChange={handleChange('no_kip')}
                                                            icon={GraduationCap}
                                                        />
                                                    </div>
                                                    <p className="mt-4 text-xs text-slate-400">
                                                        Kosongkan jika tidak memiliki program kesejahteraan.
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* STEP 5 */}
                                        {step === 5 && (
                                            <div className="p-8 space-y-8">
                                                <div>
                                                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-6">
                                                        <span className="size-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                                                            <GraduationCap className="w-4 h-4" />
                                                        </span>
                                                        Data Asal Sekolah
                                                    </h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        <div className="md:col-span-2">
                                                            <FormInput
                                                                label="Nama Sekolah Asal"
                                                                name="asal_sekolah"
                                                                placeholder="SMP Negeri Contoh 1"
                                                                value={formData.asal_sekolah}
                                                                onChange={handleChange('asal_sekolah')}
                                                                error={serverErrors.asal_sekolah}
                                                                icon={School}
                                                                required
                                                            />
                                                        </div>
                                                        <FormInput
                                                            label="No. Peserta UN"
                                                            name="no_un"
                                                            placeholder="Masukkan nomor peserta UN"
                                                            value={formData.no_un}
                                                            onChange={handleChange('no_un')}
                                                            icon={BookOpen}
                                                        />
                                                        <FormInput
                                                            label="No. Seri Ijazah"
                                                            name="no_ijazah"
                                                            placeholder="Masukkan nomor seri ijazah"
                                                            value={formData.no_ijazah}
                                                            onChange={handleChange('no_ijazah')}
                                                            icon={FileText}
                                                        />
                                                        <FormInput
                                                            label="No. SKHUN"
                                                            name="no_skhun"
                                                            placeholder="Masukkan nomor SKHUN"
                                                            value={formData.no_skhun}
                                                            onChange={handleChange('no_skhun')}
                                                            icon={FileText}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="pt-10 border-t border-slate-100">
                                                    <div className="bg-amber-50 border border-amber-100 p-6 rounded-lg flex gap-4">
                                                        <Info className="w-6 h-6 text-amber-500 shrink-0" />
                                                        <div>
                                                            <h4 className="font-bold text-amber-900">
                                                                Konfirmasi Final
                                                            </h4>
                                                            <p className="text-sm text-amber-800 mt-1">
                                                                Dengan mengklik tombol submit, saya menyatakan bahwa data yang saya masukkan adalah benar dan dapat dipertanggungjawabkan.
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Navigation Buttons */}
                                        <div className="p-8 bg-slate-50 flex justify-between items-center border-t border-slate-100">
                                            {step > 1 ? (
                                                <button
                                                    type="button"
                                                    onClick={() => dispatch(setStep(step - 1))}
                                                    className="px-6 py-2.5 rounded-lg font-bold border border-slate-200 text-slate-600 hover:bg-white transition-all flex items-center gap-2"
                                                >
                                                    <ArrowLeft className="w-4 h-4" />
                                                    Kembali
                                                </button>
                                            ) : (
                                                <div />
                                            )}

                                            {step < 5 ? (
                                                <button
                                                    type="button"
                                                    onClick={handleNext}
                                                    className="px-10 py-3 bg-green-900 text-white rounded-lg font-black text-lg shadow-xl shadow-green-900/20 hover:bg-green-800 transition-all flex items-center gap-3"
                                                >
                                                    LANJUT
                                                    <ArrowRight className="w-5 h-5" />
                                                </button>
                                            ) : (
                                                <button
                                                    type="submit"
                                                    className="px-10 py-3 bg-yellow-500 text-green-950 rounded-lg font-black text-lg shadow-xl shadow-yellow-500/20 hover:bg-yellow-400 transition-all flex items-center gap-3"
                                                >
                                                    SUBMIT PENDAFTARAN
                                                    <Rocket className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            )}
                        </>
                    ) : (
                        /* Submitted Summary View */
                        <div className="bg-white rounded-lg shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                            <div className="bg-emerald-900 p-8 text-white relative overflow-hidden">
                                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-6">
                                        <div className="size-20 rounded-lg bg-yellow-500 text-green-950 flex items-center justify-center font-black shadow-xl shadow-yellow-500/20">
                                            <CheckCircle className="w-10 h-10" />
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-black tracking-tight mb-1">
                                                Formulir Terkirim
                                            </h2>
                                            <p className="text-emerald-100/80 text-sm">
                                                Anda telah berhasil mengirimkan formulir pendaftaran. Silakan lanjutkan ke tahap unggah dokumen.
                                            </p>
                                        </div>
                                    </div>
                                    <Link
                                        href="/dokumen"
                                        className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-green-950 font-black rounded-lg transition-all shadow-lg flex items-center gap-2 whitespace-nowrap"
                                    >
                                        Lanjut Unggah Dokumen <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>

                            <div className="flex flex-wrap border-b border-slate-100 bg-slate-50/50">
                                {[
                                    ['personal', '1. Identitas'],
                                    ['parents', '2. Orang Tua'],
                                    ['periodik', '3. Periodik'],
                                    ['achievement', '4. Prestasi'],
                                    ['school', '5. Sekolah'],
                                ].map(([key, label]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => dispatch(setSummaryTab(key))}
                                        className={`flex-1 min-w-[120px] px-4 py-4 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all ${
                                            summaryTab === key
                                                ? 'text-green-900 border-green-900 bg-white'
                                                : 'text-slate-400 border-transparent hover:text-slate-600'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>

                            <div className="p-8">
                                {summaryTab === 'personal' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <User className="w-4 h-4" /> Data Diri
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem label="Nama Lengkap" value={registration.nama_lengkap} />
                                                <SummaryItem
                                                    label="Jurusan"
                                                    value={registration.jurusan_name || '-'}
                                                    highlight
                                                />
                                                <SummaryItem label="NISN" value={registration.nisn} />
                                                <SummaryItem label="NIK" value={registration.nik} />
                                                <SummaryItem label="No. KK" value={registration.no_kk} />
                                            </dl>
                                        </div>
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <Calendar className="w-4 h-4" /> Kelahiran &amp; Agama
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem
                                                    label="Tempat, Tgl Lahir"
                                                    value={`${registration.tempat_lahir}, ${registration.tanggal_lahir_formatted}`}
                                                />
                                                <SummaryItem
                                                    label="Gender"
                                                    value={
                                                        registration.jenis_kelamin === 'L'
                                                            ? 'Laki-laki'
                                                            : 'Perempuan'
                                                    }
                                                />
                                                <SummaryItem label="Agama" value={registration.agama} />
                                                <SummaryItem
                                                    label="Kewarganegaraan"
                                                    value={registration.kewarganegaraan}
                                                />
                                                <SummaryItem label="No. Akta" value={registration.no_akta} />
                                            </dl>
                                        </div>
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <MapPin className="w-4 h-4" /> Domisili &amp; Kontak
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem
                                                    label="Alamat"
                                                    value={`${registration.alamat} RT${registration.rt}/RW${registration.rw}`}
                                                />
                                                <SummaryItem
                                                    label="Dusun/Kel"
                                                    value={`${registration.dusun || '-'} / ${registration.kelurahan}`}
                                                />
                                                <SummaryItem label="Kecamatan" value={registration.kecamatan} />
                                                <SummaryItem label="WhatsApp" value={registration.no_hp} />
                                                <SummaryItem label="Email" value={registration.email} />
                                            </dl>
                                        </div>
                                    </div>
                                )}

                                {summaryTab === 'parents' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {['ayah', 'ibu', 'wali'].map((p) => (
                                            <div key={p} className="space-y-6">
                                                <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                    <Users className="w-4 h-4" /> {p.toUpperCase()}
                                                </h3>
                                                {registration[`${p}_nama`] ? (
                                                    <dl className="space-y-4">
                                                        <SummaryItem label="Nama" value={registration[`${p}_nama`]} />
                                                        <SummaryItem label="NIK" value={registration[`${p}_nik`]} />
                                                        <SummaryItem
                                                            label="Tahun Lahir"
                                                            value={registration[`${p}_tahun_lahir`]}
                                                        />
                                                        <SummaryItem
                                                            label="Pendidikan"
                                                            value={registration[`${p}_pendidikan`]}
                                                        />
                                                        <SummaryItem
                                                            label="Pekerjaan"
                                                            value={registration[`${p}_pekerjaan`]}
                                                        />
                                                        <SummaryItem
                                                            label="Penghasilan"
                                                            value={registration[`${p}_penghasilan`]}
                                                        />
                                                    </dl>
                                                ) : (
                                                    <p className="text-xs text-slate-400 italic">Data tidak diisi</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {summaryTab === 'periodik' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <Ruler className="w-4 h-4" /> Data Fisik
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem
                                                    label="Tinggi Badan"
                                                    value={`${registration.tinggi_badan} cm`}
                                                />
                                                <SummaryItem
                                                    label="Berat Badan"
                                                    value={`${registration.berat_badan} kg`}
                                                />
                                                <SummaryItem
                                                    label="Lingkar Kepala"
                                                    value={`${registration.lingkar_kepala} cm`}
                                                />
                                            </dl>
                                        </div>
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <MapIcon className="w-4 h-4" /> Jarak &amp; Waktu
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem
                                                    label="Jarak Sekolah"
                                                    value={`${registration.jarak_sekolah} km`}
                                                />
                                                <SummaryItem
                                                    label="Waktu Tempuh"
                                                    value={`${registration.waktu_jam} jam ${registration.waktu_menit} menit`}
                                                />
                                            </dl>
                                        </div>
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <Users2 className="w-4 h-4" /> Lainnya
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem
                                                    label="Jml Saudara"
                                                    value={String(registration.jumlah_saudara)}
                                                />
                                            </dl>
                                        </div>
                                    </div>
                                )}

                                {summaryTab === 'achievement' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <Award className="w-4 h-4" /> Prestasi
                                            </h3>
                                            {registration.prestasi_nama ? (
                                                <dl className="space-y-4">
                                                    <SummaryItem label="Jenis" value={registration.prestasi_jenis} />
                                                    <SummaryItem label="Tingkat" value={registration.prestasi_tingkat} />
                                                    <SummaryItem
                                                        label="Nama Lomba"
                                                        value={registration.prestasi_nama}
                                                    />
                                                    <SummaryItem label="Tahun" value={registration.prestasi_tahun} />
                                                    <SummaryItem
                                                        label="Penyelenggara"
                                                        value={registration.prestasi_penyelenggara}
                                                    />
                                                </dl>
                                            ) : (
                                                <p className="text-xs text-slate-400 italic">
                                                    Tidak ada data prestasi
                                                </p>
                                            )}
                                        </div>
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <Heart className="w-4 h-4" /> Kesejahteraan
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem label="No. KKS" value={registration.no_kks || '-'} />
                                                <SummaryItem label="No. PKH" value={registration.no_pkh || '-'} />
                                                <SummaryItem label="No. KIP" value={registration.no_kip || '-'} />
                                            </dl>
                                        </div>
                                    </div>
                                )}

                                {summaryTab === 'school' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <School className="w-4 h-4" /> Sekolah Asal
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem label="Nama Sekolah" value={registration.asal_sekolah} />
                                                <SummaryItem label="No. UN" value={registration.no_un || '-'} />
                                                <SummaryItem label="No. Ijazah" value={registration.no_ijazah || '-'} />
                                                <SummaryItem label="No. SKHUN" value={registration.no_skhun || '-'} />
                                            </dl>
                                        </div>
                                        <div className="space-y-6">
                                            <h3 className="text-sm font-black text-green-950 uppercase tracking-widest flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4" /> Status Akhir
                                            </h3>
                                            <dl className="space-y-4">
                                                <SummaryItem
                                                    label="Status"
                                                    value={String(registration.status).toUpperCase()}
                                                    highlight
                                                />
                                                <SummaryItem
                                                    label="Tgl Daftar"
                                                    value={registration.created_at_formatted}
                                                />
                                            </dl>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="p-8 border-t border-slate-100 bg-slate-50/30 flex flex-wrap gap-4">
                                <Link
                                    href="/dashboard"
                                    className="px-6 py-3 bg-emerald-900 text-white font-black rounded-lg transition-all shadow-lg shadow-emerald-900/20 flex items-center gap-2"
                                >
                                    <LayoutDashboard className="w-4 h-4" /> Ke Dashboard
                                </Link>
                                <a
                                    href="/pendaftaran/download-bukti"
                                    className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-green-950 font-black rounded-lg transition-all shadow-lg flex items-center gap-2"
                                >
                                    <FileDown className="w-4 h-4" /> Unduh Bukti (PDF)
                                </a>
                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="px-6 py-3 bg-white border-2 border-slate-200 hover:border-emerald-900 hover:text-emerald-900 text-slate-600 font-black rounded-lg transition-all flex items-center gap-2"
                                >
                                    <Printer className="w-4 h-4" /> Cetak Bukti
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <ConfirmModal
                open={confirmOpen}
                title="Kirim Pendaftaran?"
                message="Pastikan seluruh data Anda sudah benar. Data tidak dapat diubah setelah dikirim."
                confirmText="Ya, Kirim"
                variant="primary"
                loading={submitting}
                onConfirm={handleConfirmSubmit}
                onClose={() => setConfirmOpen(false)}
            />
        </StudentLayout>
    );
}
