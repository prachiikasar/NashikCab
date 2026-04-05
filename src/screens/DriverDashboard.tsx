import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { driverService, rideService } from '../services/api';
import { Ride } from '../types';

export default function DriverDashboard({ navigation }: any) {
  const { user, logout } = useAuth();
  const [isAvailable, setIsAvailable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rides, setRides] = useState<Ride[]>([]);
  const [fetchingRides, setFetchingRides] = useState(false);

  const fetchRideRequests = async () => {
    if (!isAvailable) return;
    
    setFetchingRides(true);
    try {
      // In a real app, this would be a specific endpoint for available requests
      // For MVP, we'll fetch all history and filter for REQUESTED
      const allRides = await rideService.getRideHistory();
      const requestedRides = allRides.filter(r => r.status === 'REQUESTED');
      setRides(requestedRides);
      
      if (requestedRides.length > 0) {
        // Navigate to request screen for the first one
        navigation.navigate('RideRequest', { rideId: requestedRides[0].id });
      }
    } catch (error) {
      console.error('Error fetching ride requests:', error);
    } finally {
      setFetchingRides(false);
    }
  };

  const toggleAvailability = async (value: boolean) => {
    setLoading(true);
    try {
      await driverService.updateAvailability(value);
      setIsAvailable(value);
      if (value) {
        Alert.alert('Online', 'You are now online and available for rides');
      } else {
        Alert.alert('Offline', 'You are now offline');
      }
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Could not update status');
      setIsAvailable(!value);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let interval: any;
    if (isAvailable) {
      fetchRideRequests();
      interval = setInterval(fetchRideRequests, 5000);
    }
    return () => clearInterval(interval);
  }, [isAvailable]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome, {user?.name}</Text>
        <Text style={styles.subtitle}>Driver Account</Text>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Availability Status</Text>
          <Switch 
            value={isAvailable} 
            onValueChange={toggleAvailability}
            disabled={loading}
          />
        </View>
        <Text style={[styles.statusText, { color: isAvailable ? '#4CD964' : '#FF3B30' }]}>
          {isAvailable ? 'Online' : 'Offline'}
        </Text>
        {loading && <ActivityIndicator style={styles.loader} size="small" color="#000" />}
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('RideHistory')}
        >
          <Text style={styles.menuIcon}>📜</Text>
          <Text style={styles.menuTitle}>My Ride History</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.menuIcon}>👤</Text>
          <Text style={styles.menuTitle}>My Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {isAvailable && (
        <View style={styles.monitoringSection}>
          <Text style={styles.monitoringTitle}>Monitoring for ride requests...</Text>
          {fetchingRides && <ActivityIndicator size="small" color="#666" style={{ marginTop: 10 }} />}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  header: {
    marginBottom: 30,
    marginTop: 10,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  statusCard: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    marginBottom: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
  },
  loader: {
    marginTop: 10,
  },
  menuContainer: {
    gap: 15,
  },
  menuItem: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  logoutBtn: {
    marginTop: 30,
    alignItems: 'center',
    padding: 15,
  },
  logoutText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: 'bold',
  },
  monitoringSection: {
    marginTop: 40,
    alignItems: 'center',
  },
  monitoringTitle: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
});
