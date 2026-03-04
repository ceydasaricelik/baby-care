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
import JournalScreen from './screens/JournalScreen';

const Tab = createBottomTabNavigator();

export default function App() {
    return (
        <AppProvider>
            <NavigationContainer>
                <StatusBar style="dark" />
                <Tab.Navigator
                    screenOptions={({ route }) => ({
                        headerShown: false,
                        tabBarActiveTintColor: '#5D93B4',
                        tabBarInactiveTintColor: '#8AB6D6',
                        tabBarStyle: {
                            backgroundColor: '#E3EDF4',
                            borderTopWidth: 0,
                            elevation: 10,
                            shadowColor: '#3A506B',
                            shadowOpacity: 0.1,
                            shadowRadius: 10,
                            height: 70, // Artırıldı (önceki: 60)
                            paddingBottom: 12, // Artırıldı (önceki: 8)
                            paddingTop: 10, // Artırıldı (önceki: 8)
                        },
                        tabBarLabelStyle: {
                            fontSize: 13, // Artırıldı (önceki: 12)
                            fontWeight: '600',
                            marginTop: 2,
                        },
                        tabBarIcon: ({ focused }) => {
                            let icon;
                            if (route.name === 'Dashboard') icon = '🏠';
                            else if (route.name === 'Beslenme') icon = '🍼';
                            else if (route.name === 'Ruh Hali') icon = '🧠';
                            else if (route.name === 'Günlük') icon = '📝';
                            return <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.5 }}>{icon}</Text>; // İkon boyutu artırıldı (önceki: 20)
                        }
                    })}
                >
                    <Tab.Screen name="Dashboard" component={DashboardScreen} />
                    <Tab.Screen name="Beslenme" component={FeedingScreen} />
                    <Tab.Screen name="Ruh Hali" component={MoodScreen} />
                    <Tab.Screen name="Günlük" component={JournalScreen} />
                </Tab.Navigator>
            </NavigationContainer>
        </AppProvider>
    );
}
