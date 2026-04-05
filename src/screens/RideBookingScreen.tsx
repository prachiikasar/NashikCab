import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { rideService } from '../services/api';
import MapPreview from '../components/MapPreview';

export default function RideBookingScreen({ navigation }: any) {
  const [pickup, setPickup] = useState({ lat: '20.0', lng: '73.0' });
  const [drop, setDrop] = useState({ lat: '20.5', lng: '73.5' });
  const [estimate, setEstimate] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  const handleGetEstimate = async () => {
    if (!pickup.lat || !pickup.lng || !drop.lat || !drop.lng) {
      Alert.alert('Error', 'Please provide both pickup and drop coordinates');
      return;
    }

    setLoading(true);
    try {
      const response = await rideService.estimateFare(
        { lat: parseFloat(pickup.lat), lng: parseFloat(pickup.lng) },
        { lat: parseFloat(drop.lat), lng: parseFloat(drop.lng) }
      );
      setEstimate(response);
    } catch (error: any) {
      Alert.alert('Estimate Failed', error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleBookRide = async () => {
    setBookingLoading(true);
    try {
      const ride = await rideService.bookRide(
        { lat: parseFloat(pickup.lat), lng: parseFloat(pickup.lng) },
        { lat: parseFloat(drop.lat), lng: parseFloat(drop.lng) }
      );
      navigation.navigate('RideTracking', { rideId: ride.id });
    } catch (error: any) {
      Alert.alert('Booking Failed', error.response?.data?.message || 'Something went wrong');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.mapContainer}>
        <MapPreview 
          pickup={pickup.lat && pickup.lng ? { lat: parseFloat(pickup.lat), lng: parseFloat(pickup.lng) } : null} 
          drop={drop.lat && drop.lng ? { lat: parseFloat(drop.lat), lng: parseFloat(drop.lng) } : null} 
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Pickup Location (Lat/Lng)</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.flex1]}
            placeholder="Lat"
            keyboardType="numeric"
            value={pickup.lat}
            onChangeText={(val) => setPickup({ ...pickup, lat: val })}
          />
          <TextInput
            style={[styles.input, styles.flex1]}
            placeholder="Lng"
            keyboardType="numeric"
            value={pickup.lng}
            onChangeText={(val) => setPickup({ ...pickup, lng: val })}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Drop Location (Lat/Lng)</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.flex1]}
            placeholder="Lat"
            keyboardType="numeric"
            value={drop.lat}
            onChangeText={(val) => setDrop({ ...drop, lat: val })}
          />
          <TextInput
            style={[styles.input, styles.flex1]}
            placeholder="Lng"
            keyboardType="numeric"
            value={drop.lng}
            onChangeText={(val) => setDrop({ ...drop, lng: val })}
          />
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]} 
        onPress={handleGetEstimate}
        disabled={loading || bookingLoading}
      >
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={styles.secondaryButtonText}>Get Fare Estimate</Text>
        )}
      </TouchableOpacity>

      {estimate && (
        <View style={styles.estimateContainer}>
          <View style={styles.estimateRow}>
            <Text style={styles.estimateLabel}>Estimated Distance:</Text>
            <Text style={styles.estimateValue}>{estimate.distance.toFixed(2)} km</Text>
          </View>
          <View style={styles.estimateRow}>
            <Text style={styles.estimateLabel}>Estimated Fare:</Text>
            <Text style={styles.estimateValue}>₹{estimate.fare.toFixed(2)}</Text>
          </View>

          <TouchableOpacity 
            style={styles.button} 
            onPress={handleBookRide}
            disabled={bookingLoading}
          >
            {bookingLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Confirm Booking</Text>
            )}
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
    backgroundColor: '#fff',
  },
  mapContainer: {
    height: 320,
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  flex1: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#000',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
  },
  secondaryButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  estimateContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  estimateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  estimateLabel: {
    fontSize: 16,
    color: '#666',
  },
  estimateValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});
