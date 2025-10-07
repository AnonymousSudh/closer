import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import auth from '@react-native-firebase/auth';
import { RouteProp, useRoute } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation';
import { useDispatch } from 'react-redux';
import { setSession, startLoading, stopLoading } from '../../features/auth/authSlice';
import { useAppTheme } from '../../theme/theme';
import { useLinkSessionMutation } from '../../services/api/sessionApi';

type Route = RouteProp<RootStackParamList, 'OTP'>;

export const OTPScreen: React.FC = () => {
	const route = useRoute<Route>();
	const theme = useAppTheme();
	const [code, setCode] = useState('');
	const dispatch = useDispatch();
	const [linkSession] = useLinkSessionMutation();

	const onVerify = async () => {
		try {
			dispatch(startLoading());
			const credential = auth.PhoneAuthProvider.credential(route.params.verificationId, code);
			const userCredential = await auth().signInWithCredential(credential);
			const idToken = await userCredential.user.getIdToken();
			const res = await linkSession({ idToken }).unwrap();
			dispatch(
				setSession({
					firebaseUid: userCredential.user.uid,
					sessionToken: res.sessionToken,
					userId: res.user.id,
					phoneNumber: userCredential.user.phoneNumber ?? route.params.phoneNumber,
				}),
			);
		} catch (e: any) {
			Alert.alert('Verification failed', e?.message ?? 'Unknown error');
		} finally {
			dispatch(stopLoading());
		}
	};

	return (
		<View style={{ flex: 1, padding: theme.spacing(2), backgroundColor: theme.colors.background }}>
			<Text style={{ color: theme.colors.text, fontSize: theme.fontSizes.md, marginBottom: theme.spacing(2) }}>
				Enter OTP sent to {route.params.phoneNumber}
			</Text>
			<TextInput
				placeholder="123456"
				keyboardType="number-pad"
				value={code}
				onChangeText={setCode}
				style={{
					borderWidth: 1,
					borderColor: theme.colors.border,
					padding: theme.spacing(1),
					borderRadius: 8,
					color: theme.colors.text,
					marginBottom: theme.spacing(2),
				}}
			/>
			<Button title="Verify" onPress={onVerify} />
		</View>
	);
};

