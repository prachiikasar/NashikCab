import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { rideService } from '../services/api';
import { Ride } from '../types';

export default function DriverRideRequestScreen({ route, navigation }: any) {
  const { rideId } = route.params;
  const [ride, setRide] = useState<Ride | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchRideDetails = async () => {
    try {
      const response = await rideService.getRideById(rideId);
      setRide(response);
    } catch (error) {
      console.error('Error fetching ride details:', error);
      Alert.alert('Error', 'Ride not found');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRideDetails();
    
    // Poll for status updates if ride is active
    const interval = setInterval(fetchRideDetails, 5000);
    return () => clearInterval(interval);
  }, [rideId]);

  const handleAction = async (action: 'accept' | 'start' | 'end') => {
    setActionLoading(true);
    try {
      let updatedRide: Ride;
      if (action === 'accept') {
        updatedRide = await rideService.acceptRide(rideId);
      } else if (action === 'start') {
        updatedRide = await rideService.startRide(rideId);
      } else {
        updatedRide = await rideService.endRide(rideId);
      }
      setRide(updatedRide);
      Alert.alert('Success', `Ride ${action}ed successfully`);
      if (action === 'end') {
        navigation.navigate('DriverHome');
      }
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || `Failed to ${action} ride`);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!ride) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.rideCard}>
        <Text style={styles.rideLabel}>New Ride Request</Text>
        <Text style={styles.rideStatus}>{ride.status}</Text>
      </View>

      <View style={styles.detailSection}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Passenger Name:</Text>
          <Text style={styles.detailValue}>{ride.user.name}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Passenger Phone:</Text>
          <Text style={styles.detailValue}>{ride.user.phone}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Distance:</Text>
          <Text style={styles.detailValue}>{ride.distance} km</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Estimated Fare:</Text>
          <Text style={styles.detailValue}>₹{ride.fare}</Text>
        </View>
      </View>

      <View style={styles.locationCard}>
        <Text style={styles.locationTitle}>Pickup:</Text>
        <Text style={styles.locationText}>Lat: {ride.pickup_latitude}, Lng: {ride.pickup_longitude}</Text>
        <View style={styles.divider} />
        <Text style={styles.locationTitle}>Drop:</Text>
        <Text style={styles.locationText}>Lat: {ride.drop_latitude}, Lng: {ride.drop_longitude}</Text>
      </View>

      <View style={styles.actions}>
        {ride.status === 'REQUESTED' && (
          <TouchableOpacity 
            style={styles.actionBtn} 
            onPress={() => handleAction('accept')}
            disabled={actionLoading}
          >
            {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.actionText}>Accept Ride</Text>}
          </TouchableOpacity>
        )}

        {ride.status === 'ACCEPTED' && (
          <TouchableOpacity 
            style={[styles.actionBtn, styles.startBtn]} 
            onPress={() => handleAction('start')}
            disabled={actionLoading}
          >
            {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.actionText}>Start Ride</Text>}
          </TouchableOpacity>
        )}

        {ride.status === 'STARTED' && (
          <TouchableOpacity 
            style={[styles.actionBtn, styles.endBtn]} 
            onPress={() => handleAction('end')}
            disabled={actionLoading}
          >
            {actionLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.actionText}>End Ride</Text>}
          </TouchableOpacity>
        )}

        {ride.status === 'COMPLETED' && (
          <TouchableOpacity 
            style={[styles.actionBtn, styles.homeBtn]} 
            onPress={() => navigation.navigate('DriverHome')}
          >
            <Text style={styles.actionText}>Return to Dashboard</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rideCard: {
    backgroundColor: '#000',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 25,
  },
  rideLabel: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 8,
  },
  rideStatus: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  detailSection: {
    marginBottom: 25,
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 16,
    color: '#666',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  locationCard: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 30,
  },
  locationTitle: {
    fontSize: 14,
    color: '#999',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  locationText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  actions: {
    gap: 15,
  },
  actionBtn: {
    backgroundColor: '#000',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  startBtn: {
    backgroundColor: '#5856D6',
  },
  endBtn: {
    backgroundColor: '#FF3B30',
  },
  homeBtn: {
    backgroundColor: '#8E8E93',
  },
  actionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
