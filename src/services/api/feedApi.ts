import { baseApi } from './baseApi';

type FeedItem = {
	userId: string;
	name: string;
	photos: string[];
	age?: number;
	bio?: string;
};

export const feedApi = baseApi.injectEndpoints({
	endpoints: build => ({
		getFeed: build.query<{ items: FeedItem[] }, void>({
			query: () => ({ url: '/app/feed' }),
			providesTags: ['Profile'],
		}),
		likeUser: build.mutation<{ matched: boolean; matchId?: string }, { targetUserId: string }>({
			query: body => ({ url: '/app/swipe/like', method: 'POST', body }),
			invalidatesTags: ['Profile', 'Match'],
		}),
		dislikeUser: build.mutation<{ ok: boolean }, { targetUserId: string }>({
			query: body => ({ url: '/app/swipe/dislike', method: 'POST', body }),
		}),
	}),
});

export const { useGetFeedQuery, useLikeUserMutation, useDislikeUserMutation } = feedApi;

