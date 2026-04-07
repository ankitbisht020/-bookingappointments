/**
 * AuthNavigator
 * Stack navigator for unauthenticated flow (Login / Register)
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

const Stack = createNativeStackNavigator();

const AuthNavigator = ({ onLogin, onRegister }) => {
    return (
        <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name="Login">
                {(props) => (
                    <LoginScreen
                        {...props}
                        onLogin={onLogin}
                        onNavigateRegister={() => props.navigation.navigate('Register')}
                    />
                )}
            </Stack.Screen>

            <Stack.Screen name="Register">
                {(props) => (
                    <RegisterScreen
                        {...props}
                        onRegister={onRegister}
                        onNavigateLogin={() => props.navigation.navigate('Login')}
                    />
                )}
            </Stack.Screen>
        </Stack.Navigator>
    );
};

export default AuthNavigator;
