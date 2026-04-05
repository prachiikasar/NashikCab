import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MapPreviewProps {
  pickup: { lat: number; lng: number } | null;
  drop: { lat: number; lng: number } | null;
}

export default function MapPreview({ pickup, drop }: MapPreviewProps) {
  console.log('Rendering MapPreview Web:', { pickup, drop });
  return (
    <View style={styles.webContainer}>
      <View style={styles.gridContainer}>
        {/* Visual Map Background Simulation */}
        <View style={styles.mapBackground}>
          <View style={styles.gridLineH} />
          <View style={[styles.gridLineH, { top: '33%' }]} />
          <View style={[styles.gridLineH, { top: '66%' }]} />
          <View style={styles.gridLineV} />
          <View style={[styles.gridLineV, { left: '33%' }]} />
          <View style={[styles.gridLineV, { left: '66%' }]} />
        </View>

        <Text style={styles.nashikLabel}>Nashik Map Area (Web Mode)</Text>
        {pickup && (
          <View style={[styles.marker, styles.pickupMarker, { 
            top: `${Math.max(0, Math.min(90, (20.2 - pickup.lat) * 200))}%`, 
            left: `${Math.max(0, Math.min(90, (pickup.lng - 73.6) * 200))}%` 
          }]}>
            <Text style={styles.markerText}>P</Text>
          </View>
        )}
        {drop && (
          <View style={[styles.marker, styles.dropMarker, { 
            top: `${Math.max(0, Math.min(90, (20.2 - drop.lat) * 200))}%`, 
            left: `${Math.max(0, Math.min(90, (drop.lng - 73.6) * 200))}%` 
          }]}>
            <Text style={styles.markerText}>D</Text>
          </View>
        )}
        {pickup && drop && <View style={styles.connectingLine} />}
      </View>
      <Text style={styles.webInfo}>Simulated Map: Nashik (Lat: 19.99, Lng: 73.78)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#eef2f3',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  gridContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
    backgroundColor: '#dae1e7', // Slightly darker to make grid visible
  },
  mapBackground: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.2,
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 1,
    backgroundColor: '#000',
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 1,
    backgroundColor: '#000',
  },
  nashikLabel: {
    position: 'absolute',
    top: 10,
    left: 10,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#999',
  },
  marker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  pickupMarker: {
    backgroundColor: '#4CD964',
  },
  dropMarker: {
    backgroundColor: '#FF3B30',
  },
  markerText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  connectingLine: {
    position: 'absolute',
    top: '40%', // Adjust to be more visible
    left: '20%',
    width: '60%',
    height: 4,
    backgroundColor: '#000',
    opacity: 0.3,
    transform: [{ rotate: '-15deg' }],
    borderRadius: 2,
  },
  webInfo: {
    position: 'absolute',
    bottom: 10,
    fontSize: 10,
    color: '#666',
  },
});
