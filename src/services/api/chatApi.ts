import { baseApi } from './baseApi';

export const chatApi = baseApi.injectEndpoints({
	endpoints: build => ({
		getMatches: build.query<{ items: any[] }, void>({
			query: () => ({ url: '/app/matches' }),
			providesTags: ['Match'],
		}),
		getMessages: build.query<{ items: any[] }, { matchId: string }>({
			query: ({ matchId }) => ({ url: `/app/messages/${matchId}` }),
			providesTags: (r, e, a) => [{ type: 'Message' as const, id: a.matchId }],
		}),
		sendMessage: build.mutation<{ message: any }, { matchId: string; receiverId: string; text?: string; imageUrl?: string }>(
			{
				query: body => ({ url: '/app/messages', method: 'POST', body }),
				invalidatesTags: (r, e, a) => [{ type: 'Message' as const, id: a.matchId }],
			},
		),
	}),
});

export const { useGetMatchesQuery, useGetMessagesQuery, useSendMessageMutation } = chatApi;

