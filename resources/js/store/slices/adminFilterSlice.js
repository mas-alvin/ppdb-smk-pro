import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    dashboardPeriod: 'weekly',
    registrationsSearch: '',
    registrationsStatus: 'all',
    documentsSearch: '',
    documentsStatus: 'all',
    activitySearch: '',
    activityLevel: 'all',
};

const adminFilterSlice = createSlice({
    name: 'adminFilter',
    initialState,
    reducers: {
        setDashboardPeriod(state, action) {
            state.dashboardPeriod = action.payload;
        },
        setRegistrationsSearch(state, action) {
            state.registrationsSearch = action.payload;
        },
        setRegistrationsStatus(state, action) {
            state.registrationsStatus = action.payload;
        },
        setDocumentsSearch(state, action) {
            state.documentsSearch = action.payload;
        },
        setDocumentsStatus(state, action) {
            state.documentsStatus = action.payload;
        },
        setActivitySearch(state, action) {
            state.activitySearch = action.payload;
        },
        setActivityLevel(state, action) {
            state.activityLevel = action.payload;
        },
    },
});

export const {
    setDashboardPeriod,
    setRegistrationsSearch,
    setRegistrationsStatus,
    setDocumentsSearch,
    setDocumentsStatus,
    setActivitySearch,
    setActivityLevel,
} = adminFilterSlice.actions;

export default adminFilterSlice.reducer;
