import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';

interface MapPreviewProps {
  pickup: { lat: number; lng: number } | null;
  drop: { lat: number; lng: number } | null;
}

const NASHIK_REGION = {
  latitude: 19.9975,
  longitude: 73.7898,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

export default function MapPreview({ pickup, drop }: MapPreviewProps) {
  return (
    <MapView
      style={styles.map}
      initialRegion={NASHIK_REGION}
      provider={PROVIDER_GOOGLE}
    >
      {pickup && (
        <Marker
          coordinate={{ latitude: pickup.lat, longitude: pickup.lng }}
          title="Pickup Location"
          pinColor="green"
        />
      )}
      {drop && (
        <Marker
          coordinate={{ latitude: drop.lat, longitude: drop.lng }}
          title="Drop Location"
          pinColor="red"
        />
      )}
      {pickup && drop && (
        <Polyline
          coordinates={[
            { latitude: pickup.lat, longitude: pickup.lng },
            { latitude: drop.lat, longitude: drop.lng },
          ]}
          strokeColor="#000"
          strokeWidth={3}
        />
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: 300,
    borderRadius: 12,
  },
});
