import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../../theme/theme';
import { useGetMatchesQuery } from '../../services/api/chatApi';
import { useNavigation } from '@react-navigation/native';

export const MatchesScreen: React.FC = () => {
	const theme = useAppTheme();
	const { data } = useGetMatchesQuery();
	const nav = useNavigation<any>();
	return (
		<View style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing(2) }}>
			<FlatList
				data={data?.items ?? []}
				keyExtractor={item => item.id}
				renderItem={({ item }) => (
					<TouchableOpacity
						style={{ padding: theme.spacing(2), borderBottomWidth: 1, borderBottomColor: theme.colors.border }}
						onPress={() => nav.navigate('Chat', { matchId: item.id, peerId: item.userAId })}
					>
						<Text style={{ color: theme.colors.text }}>Match {item.id}</Text>
					</TouchableOpacity>
				)}
				ListEmptyComponent={<Text style={{ color: theme.colors.text }}>No matches yet</Text>}
			/>
		</View>
	);
};

