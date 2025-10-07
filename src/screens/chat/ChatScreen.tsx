import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, Button } from 'react-native';
import { useAppTheme } from '../../theme/theme';
import { RouteProp, useRoute } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation';
import { useGetMessagesQuery, useSendMessageMutation } from '../../services/api/chatApi';

type Route = RouteProp<RootStackParamList, 'Chat'>;

export const ChatScreen: React.FC = () => {
	const theme = useAppTheme();
	const route = useRoute<Route>();
	const { data } = useGetMessagesQuery({ matchId: route.params.matchId });
	const [text, setText] = useState('');
	const [send] = useSendMessageMutation();

	return (
		<View style={{ flex: 1, backgroundColor: theme.colors.background }}>
			<FlatList
				style={{ flex: 1 }}
				inverted
				data={data?.items ?? []}
				keyExtractor={item => item.id}
				renderItem={({ item }) => (
					<View style={{ padding: theme.spacing(1) }}>
						<Text style={{ color: theme.colors.text }}>{item.text}</Text>
					</View>
				)}
			/>
			<View style={{ flexDirection: 'row', padding: theme.spacing(1), gap: theme.spacing(1) }}>
				<TextInput
					style={{ flex: 1, borderWidth: 1, borderColor: theme.colors.border, color: theme.colors.text, borderRadius: 8, padding: theme.spacing(1) }}
					value={text}
					onChangeText={setText}
					placeholder="Message"
				/>
				<Button
					title="Send"
					onPress={async () => {
						if (!text.trim()) return;
						await send({ matchId: route.params.matchId, receiverId: route.params.peerId, text }).unwrap();
						setText('');
					}}
				/>
			</View>
		</View>
	);
};

