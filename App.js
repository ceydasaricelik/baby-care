import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import { AppProvider } from './context/AppContext';
import DashboardScreen from './screens/DashboardScreen';
import FeedingScreen from './screens/FeedingScreen';
import MoodScreen from './screens/MoodScreen';

const Tab = createBottomTabNavigator();

export default function App() {
    return (
        <AppProvider>
            <NavigationContainer>
                <StatusBar style="dark" />
                <Tab.Navigator
                    screenOptions={({ route }) => ({
                        headerShown: false,
                        tabBarActiveTintColor: '#6E9277',
                        tabBarInactiveTintColor: '#8FAF9B',
                        tabBarStyle: {
                            backgroundColor: '#FFF',
                            borderTopWidth: 0,
                            elevation: 10,
                            shadowColor: '#000',
                            shadowOpacity: 0.1,
                            shadowRadius: 10,
                            height: 60,
                            paddingBottom: 8,
                            paddingTop: 8,
                        },
                        tabBarLabelStyle: {
                            fontSize: 12,
                            fontWeight: '600',
                        },
                        tabBarIcon: ({ focused }) => {
                            let icon;
                            if (route.name === 'Dashboard') icon = '🏠';
                            else if (route.name === 'Feeding Tracker') icon = '🍼';
                            else if (route.name === 'Mood & Journal') icon = '📝';
                            return <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{icon}</Text>;
                        }
                    })}
                >
                    <Tab.Screen name="Dashboard" component={DashboardScreen} />
                    <Tab.Screen name="Feeding Tracker" component={FeedingScreen} />
                    <Tab.Screen name="Mood & Journal" component={MoodScreen} />
                </Tab.Navigator>
            </NavigationContainer>
        </AppProvider>
    );
}
