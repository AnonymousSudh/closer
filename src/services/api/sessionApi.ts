import { baseApi } from './baseApi';

export const sessionApi = baseApi.injectEndpoints({
	endpoints: build => ({
		linkSession: build.mutation<{ sessionToken: string; user: { id: string } }, { idToken: string }>(
			{
				query: body => ({ url: '/auth/link-session', method: 'POST', body }),
			},
		),
	}),
});

export const { useLinkSessionMutation } = sessionApi;

