import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SwipeScreen } from '../screens/swipe/SwipeScreen';
import { MatchesScreen } from '../screens/matches/MatchesScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const SwipeStack = () => (
	<Stack.Navigator>
		<Stack.Screen name="Swipe" component={SwipeScreen} options={{ headerShown: false }} />
	</Stack.Navigator>
);

const MatchesStack = () => (
	<Stack.Navigator>
		<Stack.Screen name="Matches" component={MatchesScreen} options={{ headerShown: false }} />
	</Stack.Navigator>
);

const ProfileStack = () => (
	<Stack.Navigator>
		<Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
	</Stack.Navigator>
);

export const HomeTabs: React.FC = () => {
	return (
		<Tab.Navigator screenOptions={{ headerShown: false }}>
			<Tab.Screen name="Discover" component={SwipeStack} />
			<Tab.Screen name="MatchesTab" component={MatchesStack} options={{ title: 'Matches' }} />
			<Tab.Screen name="Me" component={ProfileStack} options={{ title: 'Profile' }} />
		</Tab.Navigator>
	);
};

