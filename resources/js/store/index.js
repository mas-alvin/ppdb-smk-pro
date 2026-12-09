import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import registrationWizardReducer from './slices/registrationWizardSlice';
import adminFilterReducer from './slices/adminFilterSlice';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        registrationWizard: registrationWizardReducer,
        adminFilter: adminFilterReducer,
    },
});

export default store;
