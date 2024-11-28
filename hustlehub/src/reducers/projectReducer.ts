// src/store/projectSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SnackbarState {
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info' | 'warning';
}

interface ProjectState {
    snackbar: SnackbarState;
}

const initialState: ProjectState = {
    snackbar: {
        open: false,
        message: '',
        severity: 'success',
    },
};

const projectSlice = createSlice({
    name: 'project',
    initialState,
    reducers: {
        showSuccessSnackbar(state, action: PayloadAction<string>) {
            state.snackbar = { open: true, message: action.payload, severity: 'success' };
        },
        showErrorSnackbar(state, action: PayloadAction<string>) {
            state.snackbar = { open: true, message: action.payload, severity: 'error' };
        },
        resetSnackbar(state) {
            state.snackbar = { open: false, message: '', severity: 'success' };
        },
    },
});

export const { showSuccessSnackbar, showErrorSnackbar, resetSnackbar } = projectSlice.actions;

export default projectSlice.reducer;
