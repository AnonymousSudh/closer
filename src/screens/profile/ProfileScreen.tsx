import React from 'react';
import { View, Text, Button } from 'react-native';
import { useAppTheme } from '../../theme/theme';
import { useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';

export const ProfileScreen: React.FC = () => {
	const theme = useAppTheme();
	const dispatch = useDispatch();
	return (
		<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
			<Text style={{ color: theme.colors.text }}>Profile Placeholder</Text>
			<View style={{ height: theme.spacing(2) }} />
			<Button title="Logout" onPress={() => dispatch(logout())} />
		</View>
	);
};

