import React from 'react';
import { Slot, SplashScreen } from 'expo-router';
import { AuthProvider } from '@/contexts/AuthContext';

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return <Slot />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}