import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    adminSidebarOpen: false,
    adminSidebarCollapsed: false,
    studentSidebarOpen: false,
    landingMobileMenuOpen: false,
    activeSettingsTab: 'general',
    activeDetailTab: 'identitas',
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleAdminSidebar(state) {
            state.adminSidebarOpen = !state.adminSidebarOpen;
        },
        setAdminSidebarOpen(state, action) {
            state.adminSidebarOpen = Boolean(action.payload);
        },
        toggleAdminSidebarCollapsed(state) {
            state.adminSidebarCollapsed = !state.adminSidebarCollapsed;
        },
        setStudentSidebarOpen(state, action) {
            state.studentSidebarOpen = Boolean(action.payload);
        },
        setLandingMobileMenuOpen(state, action) {
            state.landingMobileMenuOpen = Boolean(action.payload);
        },
        setActiveSettingsTab(state, action) {
            state.activeSettingsTab = action.payload;
        },
        setActiveDetailTab(state, action) {
            state.activeDetailTab = action.payload;
        },
    },
});

export const {
    toggleAdminSidebar,
    setAdminSidebarOpen,
    toggleAdminSidebarCollapsed,
    setStudentSidebarOpen,
    setLandingMobileMenuOpen,
    setActiveSettingsTab,
    setActiveDetailTab,
} = uiSlice.actions;

export default uiSlice.reducer;
