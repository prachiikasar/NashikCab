import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { UserRole } from '../types';
import { useAuth } from '../context/AuthContext';

// Screens
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import UserHomeScreen from '../screens/UserHomeScreen';
import DriverDashboard from '../screens/DriverDashboard';
import RideBookingScreen from '../screens/RideBookingScreen';
import RideTrackingScreen from '../screens/RideTrackingScreen';
import RideHistoryScreen from '../screens/RideHistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DriverRideRequestScreen from '../screens/DriverRideRequestScreen';

const Stack = createStackNavigator();

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

const UserStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="UserHome" component={UserHomeScreen} options={{ title: 'Nashik Cab' }} />
    <Stack.Screen name="RideBooking" component={RideBookingScreen} options={{ title: 'Book a Ride' }} />
    <Stack.Screen name="RideTracking" component={RideTrackingScreen} options={{ title: 'Ride Status' }} />
    <Stack.Screen name="RideHistory" component={RideHistoryScreen} options={{ title: 'My Rides' }} />
    <Stack.Screen name="Profile" component={ProfileScreen} />
  </Stack.Navigator>
);

const DriverStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="DriverHome" component={DriverDashboard} options={{ title: 'Driver Dashboard' }} />
    <Stack.Screen name="RideRequest" component={DriverRideRequestScreen} options={{ title: 'New Request' }} />
    <Stack.Screen name="Profile" component={ProfileScreen} />
    <Stack.Screen name="RideHistory" component={RideHistoryScreen} options={{ title: 'Completed Rides' }} />
  </Stack.Navigator>
);

export default function AppNavigator() {
  const { user, login, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {!user ? (
        <AuthStack />
      ) : user.role === 'USER' ? (
        <UserStack />
      ) : (
        <DriverStack />
      )}
    </NavigationContainer>
  );
}
