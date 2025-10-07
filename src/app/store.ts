import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { baseApi } from '../services/api/baseApi';
import authReducer from '../features/auth/authSlice';
import chatReducer from '../features/chat/chatSlice';
import matchesReducer from '../features/matches/matchesSlice';
import profileReducer from '../features/profile/profileSlice';
import subscriptionReducer from '../features/subscription/subscriptionSlice';

export const store = configureStore({
	reducer: {
		auth: authReducer,
		chat: chatReducer,
		matches: matchesReducer,
		profile: profileReducer,
		subscription: subscriptionReducer,
		[baseApi.reducerPath]: baseApi.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({ serializableCheck: false }).concat(baseApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

