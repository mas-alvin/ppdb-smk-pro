import { createSlice } from '@reduxjs/toolkit';

export const initialWizardFormData = {
    // Step 1
    jurusan_id: '',
    nama_lengkap: '',
    jenis_kelamin: '',
    nisn: '',
    nik: '',
    no_kk: '',
    tempat_lahir: '',
    tanggal_lahir: '',
    no_akta: '',
    agama: '',
    kewarganegaraan: 'WNI',
    alamat: '',
    rt: '',
    rw: '',
    dusun: '',
    kelurahan: '',
    kecamatan: '',
    kode_pos: '',
    no_hp: '',
    email: '',
    // Step 2
    ayah_nama: '',
    ayah_nik: '',
    ayah_tahun_lahir: '',
    ayah_pendidikan: '',
    ayah_pekerjaan: '',
    ayah_penghasilan: '',
    ibu_nama: '',
    ibu_nik: '',
    ibu_tahun_lahir: '',
    ibu_pendidikan: '',
    ibu_pekerjaan: '',
    ibu_penghasilan: '',
    wali_nama: '',
    wali_nik: '',
    wali_tahun_lahir: '',
    wali_pendidikan: '',
    wali_pekerjaan: '',
    wali_penghasilan: '',
    // Step 3
    tinggi_badan: '',
    berat_badan: '',
    lingkar_kepala: '',
    jarak_sekolah: '',
    waktu_jam: '',
    waktu_menit: '',
    jumlah_saudara: '',
    // Step 4
    prestasi_jenis: '',
    prestasi_tingkat: '',
    prestasi_nama: '',
    prestasi_tahun: '',
    prestasi_penyelenggara: '',
    no_kks: '',
    no_pkh: '',
    no_kip: '',
    // Step 5
    asal_sekolah: '',
    no_un: '',
    no_ijazah: '',
    no_skhun: '',
};

const initialState = {
    step: 1,
    summaryTab: 'personal',
    formData: { ...initialWizardFormData },
    initializedForUserId: null,
};

const registrationWizardSlice = createSlice({
    name: 'registrationWizard',
    initialState,
    reducers: {
        initUserDefaults(state, action) {
            const { userId, name, email } = action.payload || {};
            if (state.initializedForUserId !== userId) {
                state.initializedForUserId = userId;
                if (!state.formData.nama_lengkap && name) {
                    state.formData.nama_lengkap = name;
                }
                if (!state.formData.email && email) {
                    state.formData.email = email;
                }
            }
        },
        setStep(state, action) {
            state.step = action.payload;
        },
        updateField(state, action) {
            const { name, value } = action.payload;
            state.formData[name] = value;
        },
        setSummaryTab(state, action) {
            state.summaryTab = action.payload;
        },
        resetWizard(state) {
            state.step = 1;
            state.formData = { ...initialWizardFormData };
            state.initializedForUserId = null;
        },
    },
});

export const {
    initUserDefaults,
    setStep,
    updateField,
    setSummaryTab,
    resetWizard,
} = registrationWizardSlice.actions;

export default registrationWizardSlice.reducer;
