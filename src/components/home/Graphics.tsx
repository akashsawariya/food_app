import { View, Text } from 'react-native';
import React from 'react';
import { homeStyles } from '@unistyles/homeStyles';
import LottieView from 'lottie-react-native';

const Graphics = () => {
  return (
    <View style={homeStyles.lottieContainer} pointerEvents="none">
      <LottieView
        enableMergePathsAndroidForKitKatAndAbove
        enableSafeModeAndroid
        source={require('@assets/animations/event.json')}
        style={homeStyles.lottie}
        resizeMode="cover"
        autoPlay
        loop
        hardwareAccelerationAndroid
      />
    </View>
  );
};

export default Graphics;
