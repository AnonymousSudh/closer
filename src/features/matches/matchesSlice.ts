import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Match = {
	id: string;
	peerId: string;
	lastMessage?: string;
	unreadCount: number;
	createdAt: string;
};

export type MatchesState = {
	items: Match[];
};

const initialState: MatchesState = {
	items: [],
};

const matchesSlice = createSlice({
	name: 'matches',
	initialState,
	reducers: {
		setMatches(state, action: PayloadAction<Match[]>) {
			state.items = action.payload;
		},
		addMatch(state, action: PayloadAction<Match>) {
			state.items.unshift(action.payload);
		},
		incrementUnread(state, action: PayloadAction<{ matchId: string }>) {
			const m = state.items.find(i => i.id === action.payload.matchId);
			if (m) m.unreadCount += 1;
		},
		resetUnread(state, action: PayloadAction<{ matchId: string }>) {
			const m = state.items.find(i => i.id === action.payload.matchId);
			if (m) m.unreadCount = 0;
		},
	},
});

export const { setMatches, addMatch, incrementUnread, resetUnread } = matchesSlice.actions;
export default matchesSlice.reducer;

