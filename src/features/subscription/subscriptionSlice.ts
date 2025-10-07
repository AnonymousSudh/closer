import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Plan = 'monthly' | 'quarterly' | 'yearly' | 'free';

export type SubscriptionState = {
	plan: Plan;
	isPremium: boolean;
	features: Record<string, boolean>;
};

const initialState: SubscriptionState = {
	plan: 'free',
	isPremium: false,
	features: {
		superLike: false,
		unlimitedRewinds: false,
		seeWhoLikedYou: false,
	},
};

const subscriptionSlice = createSlice({
	name: 'subscription',
	initialState,
	reducers: {
		setSubscription(
			state,
			action: PayloadAction<{ plan: Plan; features?: Record<string, boolean> }>,
		) {
			state.plan = action.payload.plan;
			state.isPremium = action.payload.plan !== 'free';
			if (action.payload.features) state.features = action.payload.features;
		},
	},
});

export const { setSubscription } = subscriptionSlice.actions;
export default subscriptionSlice.reducer;

