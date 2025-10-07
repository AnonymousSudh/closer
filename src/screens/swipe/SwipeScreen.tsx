import React, { useMemo, useState } from 'react';
import { View, Text, Button } from 'react-native';
import { useAppTheme } from '../../theme/theme';
import { useDislikeUserMutation, useGetFeedQuery, useLikeUserMutation } from '../../services/api/feedApi';

export const SwipeScreen: React.FC = () => {
	const theme = useAppTheme();
	const { data } = useGetFeedQuery();
	const [like] = useLikeUserMutation();
	const [dislike] = useDislikeUserMutation();
	const [index, setIndex] = useState(0);
	const current = useMemo(() => data?.items?.[index], [data, index]);

	return (
		<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background, padding: theme.spacing(2) }}>
			{!current ? (
				<Text style={{ color: theme.colors.text }}>No more cards</Text>
			) : (
				<View style={{ width: '100%', gap: theme.spacing(2) }}>
					<Text style={{ color: theme.colors.text, fontSize: theme.fontSizes.lg }}>{current.name}</Text>
					<View style={{ flexDirection: 'row', gap: theme.spacing(2), justifyContent: 'center' }}>
						<Button title="Dislike" color="#999" onPress={async () => { setIndex(i => i + 1); try { await dislike({ targetUserId: current.userId }).unwrap(); } catch {} }} />
						<Button title="Like" color={theme.colors.primary} onPress={async () => { setIndex(i => i + 1); try { const r = await like({ targetUserId: current.userId }).unwrap(); if (r.matched) { /* TODO: toast/push */ } } catch {} }} />
					</View>
				</View>
			)}
		</View>
	);
};

