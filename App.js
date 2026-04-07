/**
 * App.js — Root Entry Point
 * Manages auth state and renders AuthNavigator or AppNavigator
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import useAuth from './src/hooks/useAuth';
import AuthNavigator from './src/navigation/AuthNavigator';
import AppNavigator from './src/navigation/AppNavigator';
import LoadingSpinner from './src/components/LoadingSpinner';

export default function App() {
  const { user, loading, login, register, logout } = useAuth();

  // Show full-screen spinner while checking stored session
  if (loading) {
    return (
      <SafeAreaProvider>
        <LoadingSpinner fullScreen message="Starting app..." />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style={user ? 'light' : 'dark'} />
        {user ? (
          // Authenticated: show main app with bottom tabs
          <AppNavigator user={user} onLogout={logout} />
        ) : (
          // Unauthenticated: show login/register stack
          <AuthNavigator onLogin={login} onRegister={register} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
