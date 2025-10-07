import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Profile = {
	id: string;
	name: string;
	bio?: string;
	age?: number;
	gender?: string;
	photos: string[];
	interests: string[];
	location?: { lat: number; lng: number };
	preferredDistanceKm?: number;
	ageRange?: { min: number; max: number };
	showDistance?: boolean;
};

type ProfileState = {
	self: Profile | null;
};

const initialState: ProfileState = { self: null };

const profileSlice = createSlice({
	name: 'profile',
	initialState,
	reducers: {
		setProfile(state, action: PayloadAction<Profile>) {
			state.self = action.payload;
		},
		updateProfile(state, action: PayloadAction<Partial<Profile>>) {
			if (!state.self) return;
			state.self = { ...state.self, ...action.payload } as Profile;
		},
		clearProfile(state) {
			state.self = null;
		},
	},
});

export const { setProfile, updateProfile, clearProfile } = profileSlice.actions;
export default profileSlice.reducer;

