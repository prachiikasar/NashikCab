import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { rideService } from '../services/api';
import { Ride } from '../types';
import MapPreview from '../components/MapPreview';

export default function RideTrackingScreen({ route, navigation }: any) {
  const { rideId } = route.params;
  const [ride, setRide] = useState<Ride | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRideStatus = async () => {
    try {
      const updatedRide = await rideService.getRideById(rideId);
      setRide(updatedRide);
    } catch (error: any) {
      console.error('Error fetching ride status:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRideStatus();
    
    // Poll every 5 seconds
    const interval = setInterval(fetchRideStatus, 5000);
    
    return () => clearInterval(interval);
  }, [rideId]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!ride) {
    return (
      <View style={styles.centered}>
        <Text>Ride not found</Text>
      </View>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'REQUESTED': return '#007AFF';
      case 'ACCEPTED': return '#5856D6';
      case 'STARTED': return '#4CD964';
      case 'COMPLETED': return '#8E8E93';
      default: return '#000';
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.mapContainer}>
        <MapPreview 
          pickup={{ lat: parseFloat(ride.pickup_latitude), lng: parseFloat(ride.pickup_longitude) }} 
          drop={{ lat: parseFloat(ride.drop_latitude), lng: parseFloat(ride.drop_longitude) }} 
        />
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>Ride Status</Text>
        <Text style={[styles.statusValue, { color: getStatusColor(ride.status) }]}>
          {ride.status}
        </Text>
      </View>

      {ride.driver && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Driver Details</Text>
          <View style={styles.detailCard}>
            <Text style={styles.detailText}>Driver Name: {ride.driver.user.name}</Text>
            <Text style={styles.detailText}>Phone: {ride.driver.user.phone}</Text>
            <Text style={styles.detailText}>Vehicle: {ride.driver.vehicle_type}</Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ride Details</Text>
        <View style={styles.detailCard}>
          <Text style={styles.detailText}>Fare: ₹{ride.fare}</Text>
          <Text style={styles.detailText}>Distance: {ride.distance} km</Text>
          <Text style={styles.detailText}>Payment: {ride.payment_status}</Text>
        </View>
      </View>

      {ride.status === 'COMPLETED' && (
        <View style={styles.completionCard}>
          <Text style={styles.completionTitle}>Ride Completed!</Text>
          <Text style={styles.completionDesc}>Thank you for riding with Nashik Cab.</Text>
          <TouchableOpacity 
            style={styles.homeBtn}
            onPress={() => navigation.navigate('UserHome')}
          >
            <Text style={styles.homeBtnText}>Go to Home</Text>
          </TouchableOpacity>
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
  mapContainer: {
    height: 250,
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusCard: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statusLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  statusValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  detailCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  detailText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#444',
  },
  completionCard: {
    backgroundColor: '#4CD964',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  completionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  completionDesc: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  homeBtn: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  homeBtnText: {
    color: '#4CD964',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
