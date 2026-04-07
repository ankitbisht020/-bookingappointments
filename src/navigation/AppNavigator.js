/**
 * AppNavigator
 * Bottom tabs + nested stacks for authenticated users
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View, StyleSheet } from 'react-native';

import HomeScreen from '../screens/home/HomeScreen';
import ProviderDetailScreen from '../screens/home/ProviderDetailScreen';
import BookingScreen from '../screens/booking/BookingScreen';
import MyAppointmentsScreen from '../screens/appointments/MyAppointmentsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { COLORS, FONT_SIZES } from '../utils/constants';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

// ----- Tab Bar Icon Component -----
const TabIcon = ({ emoji, label, focused }) => (
    <View style={styles.tabIconContainer}>
        <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>{emoji}</Text>
        <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{label}</Text>
    </View>
);

// ----- Home Stack (Home → Detail → Booking) -----
const HomeStackNavigator = ({ user }) => (
    <HomeStack.Navigator>
        <HomeStack.Screen
            name="ProviderList"
            options={{ title: 'Find a Provider', headerShown: false }}
        >
            {(props) => <HomeScreen {...props} user={user} />}
        </HomeStack.Screen>

        <HomeStack.Screen
            name="ProviderDetail"
            options={({ route }) => ({
                title: route.params?.provider?.name || 'Provider',
                headerTintColor: COLORS.primary,
                headerBackTitle: 'Back',
                headerStyle: { backgroundColor: COLORS.background },
                headerShadowVisible: false,
            })}
        >
            {(props) => <ProviderDetailScreen {...props} user={user} />}
        </HomeStack.Screen>

        <HomeStack.Screen
            name="Booking"
            options={({ route }) => ({
                title: 'Book Appointment',
                headerTintColor: COLORS.primary,
                headerBackTitle: 'Back',
                headerStyle: { backgroundColor: COLORS.background },
                headerShadowVisible: false,
            })}
        >
            {(props) => <BookingScreen {...props} user={user} />}
        </HomeStack.Screen>
    </HomeStack.Navigator>
);

// ----- Main Bottom Tab Navigator -----
const AppNavigator = ({ user, onLogout }) => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
            }}
        >
            <Tab.Screen
                name="Home"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon emoji="🏠" label="Home" focused={focused} />
                    ),
                }}
            >
                {() => <HomeStackNavigator user={user} />}
            </Tab.Screen>

            <Tab.Screen
                name="MyAppointments"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon emoji="📋" label="Bookings" focused={focused} />
                    ),
                }}
            >
                {(props) => <MyAppointmentsScreen {...props} user={user} />}
            </Tab.Screen>

            <Tab.Screen
                name="Profile"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon emoji="👤" label="Profile" focused={focused} />
                    ),
                }}
            >
                {(props) => <ProfileScreen {...props} user={user} onLogout={onLogout} />}
            </Tab.Screen>
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        height: 70,
        paddingBottom: 8,
        paddingTop: 8,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 10,
    },
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 50,
    },
    tabEmoji: {
        fontSize: 18,
        opacity: 0.5,
    },
    tabEmojiActive: {
        opacity: 1,
    },
    tabLabel: {
        fontSize: FONT_SIZES.xs - 2,
        color: COLORS.textMuted,
        marginTop: 2,
        fontWeight: '500',
    },
    tabLabelActive: {
        color: COLORS.primary,
        fontWeight: '700',
    },
});

export default AppNavigator;
