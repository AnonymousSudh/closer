import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { OTPScreen } from '../screens/onboarding/OTPScreen';
import { HomeTabs } from './tabs';
import { ChatScreen } from '../screens/chat/ChatScreen';
import Login from '../screens/login/Login';
import OtpVerification from '../screens/otpVerification/otpVerification';

export type RootStackParamList = {
	Onboarding: undefined;
	OTP: { phoneNumber: string; verificationId: string };
	Main: undefined;
	Chat: { matchId: string; peerId: string };
	Login: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
	const isAuthenticated = useSelector((s: RootState) => !!s.auth.sessionToken);
	return (
		<Stack.Navigator screenOptions={{ headerShown: false }}>
			{!isAuthenticated ? (
				<>
					<Stack.Screen name="OtpVerification" component={OtpVerification} />
					<Stack.Screen name="Login" component={Login} />
					<Stack.Screen name="OTP" component={OTPScreen} />
				</>
			) : (
				<>
					<Stack.Screen name="Main" component={HomeTabs} />
					<Stack.Screen name="Chat" component={ChatScreen} />
				</>
			)}
		</Stack.Navigator>
	);
};

