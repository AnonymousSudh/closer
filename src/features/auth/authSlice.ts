import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AuthState = {
	firebaseUid: string | null;
	phoneNumber: string | null;
	sessionToken: string | null;
	userId: string | null;
	loading: boolean;
};

const initialState: AuthState = {
	firebaseUid: null,
	phoneNumber: null,
	sessionToken: null,
	userId: null,
	loading: false,
};

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		startLoading(state) {
			state.loading = true;
		},
		stopLoading(state) {
			state.loading = false;
		},
		setSession(
			state,
			action: PayloadAction<{ firebaseUid: string; sessionToken: string; userId: string; phoneNumber?: string }>,
		) {
			state.firebaseUid = action.payload.firebaseUid;
			state.sessionToken = action.payload.sessionToken;
			state.userId = action.payload.userId;
			if (action.payload.phoneNumber) state.phoneNumber = action.payload.phoneNumber;
			state.loading = false;
		},
		logout(state) {
			state.firebaseUid = null;
			state.sessionToken = null;
			state.userId = null;
			state.phoneNumber = null;
			state.loading = false;
		},
		setPhone(state, action: PayloadAction<string>) {
			state.phoneNumber = action.payload;
		},
	},
});

export const { startLoading, stopLoading, setSession, logout, setPhone } = authSlice.actions;
export default authSlice.reducer;

