import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
    id: string;
    name: string;
    email: string;
    role: string;
}

const initialState: AuthState = {
    id: '',
    name: '',
    email: '',
    role: '',
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<AuthState>) => action.payload,
        logout: () => initialState,
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
