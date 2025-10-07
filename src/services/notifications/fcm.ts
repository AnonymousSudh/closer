import messaging from '@react-native-firebase/messaging';
import { baseApi } from '../api/baseApi';

export async function requestFcmPermission(): Promise<boolean> {
	const authStatus = await messaging().requestPermission();
	const enabled =
		authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
		authStatus === messaging.AuthorizationStatus.PROVISIONAL;
	return enabled;
}

export async function registerFcmToken(api = baseApi) {
	const token = await messaging().getToken();
	// Replace with a proper endpoint once backend is added
	try {
		await fetch((process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:4000') + '/notifications/register', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ token }),
		});
	} catch {}
}

export function setupNotificationHandlers() {
	messaging().onMessage(async remoteMessage => {
		// Foreground message handling
		// Could dispatch a toast or badge update here
	});

	messaging().setBackgroundMessageHandler(async remoteMessage => {
		// Background handler
	});
}

