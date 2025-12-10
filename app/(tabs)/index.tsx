import React, { useRef, useState, useCallback, useEffect } from 'react';
import { StyleSheet, View, Text, Animated } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import BottomSheet from '@gorhom/bottom-sheet';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import CafeBottomSheet from '../../components/CafeBottomSheet';
import { cafes } from '../../constants/cafes';

export default function HomeScreen() {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [selectedCafe, setSelectedCafe] = useState<any>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const initialRegion = {
    latitude: 37.8651,
    longitude: 27.8442,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleMarkerPress = useCallback((cafe: any) => {
    setSelectedCafe(cafe);

    setTimeout(() => {
      bottomSheetRef.current?.expand();
    }, 100);
  }, []);

  const handleCloseBottomSheet = useCallback(() => {
    setSelectedCafe(null);
  }, []);

  return (
    <View className="flex-1 bg-[#FFF9E5]">
      <View
        className="flex-row items-center justify-between bg-blue-500 px-5 py-4 shadow-lg"
        style={{ paddingTop: 50 }}>
        <Text
          className="text-2xl font-bold text-white"
          style={{
            textShadowColor: 'rgba(0, 0, 0, 0.3)',
            textShadowOffset: { width: 2, height: 2 },
            textShadowRadius: 4,
          }}>
          ☕ Zootropia Cafe
        </Text>
        <View className="flex-row items-center gap-1 rounded-full bg-white/30 px-3 py-1.5">
          <MaterialCommunityIcons name="map-marker" size={16} color="#fff" />
          <Text className="text-sm font-bold text-white">{cafes.length} Cafe</Text>
        </View>
      </View>

      <View className="flex-1">
        <MapView
          style={StyleSheet.absoluteFillObject}
          initialRegion={initialRegion}
          showsUserLocation={true}
          showsMyLocationButton={true}
          showsCompass={true}>
          {cafes.map((cafe) => (
            <Marker
              key={cafe.id}
              coordinate={{
                latitude: cafe.latitude,
                longitude: cafe.longitude,
              }}
              onPress={() => handleMarkerPress(cafe)}>
              <Animated.View
                className="h-20 w-20 items-center justify-center"
                style={{
                  transform: [{ scale: pulseAnim }],
                }}>
                <Image source={cafe.logo} style={styles.markerLogo} contentFit="contain" />

                <View className="absolute -right-1 -top-1 rounded-full border-2 border-white bg-[#FFD93D] px-2.5 py-1 shadow-md">
                  <Text className="text-xs font-bold text-gray-900">★ {cafe.rating}</Text>
                </View>
              </Animated.View>
            </Marker>
          ))}
        </MapView>
      </View>

      <CafeBottomSheet
        bottomSheetRef={bottomSheetRef}
        selectedCafe={selectedCafe}
        onClose={handleCloseBottomSheet}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  markerLogo: {
    width: 70,
    height: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
});
