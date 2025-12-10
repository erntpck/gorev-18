import React, { useMemo, useCallback } from 'react';
import { View, Text, Dimensions, TouchableOpacity } from 'react-native';
import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function CafeBottomSheet({ bottomSheetRef, selectedCafe, onClose }: any) {
  const snapPoints = useMemo(() => ['45%', '75%'], []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
        pressBehavior="close"
      />
    ),
    []
  );

  const handleSheetChange = useCallback(
    (index: number) => {
      if (index === -1) {
        onClose();
      }
    },
    [onClose]
  );

  if (!selectedCafe) {
    return (
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        onChange={handleSheetChange}>
        <View />
      </BottomSheet>
    );
  }

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose={true}
      backdropComponent={renderBackdrop}
      onChange={handleSheetChange}
      backgroundStyle={{
        backgroundColor: '#FFF9E5',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
      }}
      handleIndicatorStyle={{
        backgroundColor: '#FFD93D',
        width: 50,
        height: 5,
        borderRadius: 3,
      }}>
      <BottomSheetScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="relative h-[200px] w-full">
          <Image
            source={selectedCafe.image}
            style={{ width: width, height: 200 }}
            contentFit="cover"
            transition={300}
          />
          <View className="absolute bottom-0 left-0 right-0 bg-black/50 p-4">
            <Text
              className="text-3xl font-bold text-white"
              style={{
                textShadowColor: 'rgba(0, 0, 0, 0.5)',
                textShadowOffset: { width: 2, height: 2 },
                textShadowRadius: 4,
              }}>
              {selectedCafe.name}
            </Text>
          </View>
        </View>

        <View className="gap-4 p-5">
          <View className="flex-row gap-3">
            <View className="flex-row items-center gap-2 rounded-full bg-[#FFD93D] px-4 py-2.5 shadow-lg">
              <MaterialCommunityIcons name="star" size={20} color="#fff" />
              <Text className="text-lg font-bold text-white">{selectedCafe.rating}</Text>
            </View>

            <View className="flex-row items-center gap-1 rounded-full border-2 border-[#FF6B6B] bg-[#FFE5E5] px-3 py-2.5">
              <MaterialCommunityIcons name="fire" size={16} color="#FF6B6B" />
              <Text className="text-sm font-bold text-[#FF6B6B]">Popüler</Text>
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-base font-bold text-gray-900">📝 Hakkında</Text>
            <Text className="text-sm leading-5 text-gray-600">{selectedCafe.description}</Text>
          </View>

          <View className="flex-row items-center gap-3 rounded-2xl border-2 border-[#2196F3] bg-[#E3F2FD] p-4">
            <MaterialCommunityIcons name="map-marker" size={24} color="#1976D2" />
            <View className="flex-1">
              <Text className="mb-1 text-xs font-bold text-[#1976D2]">KONUM</Text>
              <Text className="text-sm font-semibold text-[#1565C0]">
                {selectedCafe.latitude.toFixed(4)}, {selectedCafe.longitude.toFixed(4)}
              </Text>
            </View>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-[#4CAF50] p-3.5">
              <MaterialCommunityIcons name="navigation" size={20} color="#fff" />
              <Text className="text-sm font-bold text-white">Yol Tarifi</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-[#2196F3] p-3.5">
              <MaterialCommunityIcons name="phone" size={20} color="#fff" />
              <Text className="text-sm font-bold text-white">Ara</Text>
            </TouchableOpacity>
          </View>
        </View>
      </BottomSheetScrollView>
    </BottomSheet>
  );
}
