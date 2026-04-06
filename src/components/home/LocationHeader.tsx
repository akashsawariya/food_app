import { View, Text, TouchableOpacity, Image, Platform } from 'react-native';
import React from 'react';
import { useSharedState } from '@features/tabs/SharedContext';
import Animated, {
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { homeStyles } from '@unistyles/homeStyles';
import Icon from '@components/global/Icon';
import CustomText from '@components/global/CustomText';

const LocationHeader = () => {
  const { scrollYGlobal } = useSharedState();
  const textColor = '#fff';
  const opacityFadingStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollYGlobal.value, [0, 80], [1, 0]);
    return {
      opacity: opacity,
    };
  });

  return (
    <Animated.View style={opacityFadingStyle}>
      <SafeAreaView
        // style={{ flex: 1 }}
        edges={Platform.OS === 'ios' ? ['top'] : []}
      />
      <View style={homeStyles.flexRowBetween}>
        <View style={homeStyles.flexRowGap}>
          <Icon
            name="location"
            color={textColor}
            iconFamily="Ionicons"
            size={32}
          />
          <View>
            <TouchableOpacity style={homeStyles.flexRow}>
              <CustomText variant="h5" color={textColor} fontFamily="Okra-Bold">
                Erangle, Pochinki
              </CustomText>
              <Icon
                name="chevron-down"
                color={textColor}
                iconFamily="Ionicons"
                size={18}
              />
            </TouchableOpacity>
            <CustomText color={textColor} fontFamily="Okra-Medium">
              Gurgaon, Haryana
            </CustomText>
          </View>
        </View>

        <View style={homeStyles.flexRowGap}>
          <TouchableOpacity style={homeStyles.translation}>
            <Image
              source={require('@assets/icons/translation.png')}
              style={homeStyles.translationIcon}
            />
          </TouchableOpacity>

          <TouchableOpacity style={homeStyles.profileAvatar}>
            <Image
              source={require('@assets/icons/golden_circle.png')}
              style={homeStyles.goldenCircle}
            />
            <Image
              source={require('@assets/images/user.jpg')}
              style={homeStyles.profileImage}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

export default LocationHeader;
