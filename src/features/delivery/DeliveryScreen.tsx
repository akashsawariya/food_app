import { View, Text, Platform, StatusBar } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSharedState } from '@features/tabs/SharedContext';
import Animated, {
  Extrapolate,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { homeStyles } from '@unistyles/homeStyles';
import Graphics from '@components/home/Graphics';
import HeaderSection from '@components/home/HeaderSection';
import MainList from '@components/list/MainList';

const DeliveryScreen = () => {
  const insets = useSafeAreaInsets();
  const { scrollYGlobal } = useSharedState();

  const backgroundColorChanges = useAnimatedStyle(() => {
    const opacity = interpolate(scrollYGlobal.value, [1, 50], [0, 1]);
    return {
      backgroundColor: `rgba(255,255,255,${opacity})`,
    };
  });

  const moveUpStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollYGlobal.value,
      [0, 50],
      [0, -50],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ translateY: translateY }],
    };
  });

  const moveUpStyleNotExtrapolate = useAnimatedStyle(() => {
    const translateY = interpolate(scrollYGlobal.value, [0, 50], [0, -50]);
    return {
      transform: [{ translateY: translateY }],
    };
  });

  return (
    <View style={homeStyles.container}>
      <StatusBar barStyle='light-content' translucent backgroundColor='transparent' />
      <Animated.View style={moveUpStyle}>
        <Animated.View style={moveUpStyleNotExtrapolate}>
          <Graphics />
        </Animated.View>

        <Animated.View style={[backgroundColorChanges, homeStyles.topHeader]}>
          <View style={{ height: Platform.OS === 'android' ? insets.top : 0 }} />
          <HeaderSection />
        </Animated.View>
      </Animated.View>

      <Animated.View style={moveUpStyle}>
        <MainList />
      </Animated.View>
    </View>
  );
};

export default DeliveryScreen;



