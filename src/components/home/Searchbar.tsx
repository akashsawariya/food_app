import {
  View,
  Text,
  Platform,
  TouchableOpacity,
  Pressable,
  Image,
} from 'react-native';
import React from 'react';
import { useSharedState } from '@features/tabs/SharedContext';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { homeStyles } from '@unistyles/homeStyles';
import Icon from '@components/global/Icon';
import { Colors } from '@unistyles/Constants';
import CustomText from '@components/global/CustomText';
import RollingContent from 'react-native-rolling-bar';
import { useAppDispatch, useAppSelector } from '@states/reduxHook';
import { setVegMode } from '@states/reducers/userSlice';

const searchItems: string[] = [
  'Search "chai samosa"',
  'Search "cake"',
  'Search "ice cream"',
  'Search "pizza"',
  'Search "biryani"',
];

const Searchbar = () => {
  const dispatch = useAppDispatch();
  const isVegMode = useAppSelector(state => state.user.isVegMode);
  const { scrollYGlobal } = useSharedState();
  // const textColorAnimation = useAnimatedStyle(() => {
  //   const textColor = interpolate(scrollYGlobal.value, [0, 80], [255, 0]);
  //   return {
  //     color: `rgba(${textColor},${textColor},${textColor})`,
  //   };
  // });

  const textColorAnimation = useAnimatedStyle(() => {
    const textColor = interpolate(
      scrollYGlobal.value,
      [0, 80],
      [255, 0],
      Extrapolation.CLAMP   // ✅ important
    );

    return {
      color: `rgba(${textColor},${textColor},${textColor},1)`,
    };
  });

  return (
    <>
      <SafeAreaView edges={Platform.OS === 'ios' ? ['top'] : []} />
      <View style={[homeStyles.flexRowBetween, homeStyles.padding]}>
        <TouchableOpacity
          style={homeStyles.searchInputContainer}
          activeOpacity={0.8}
        >
          <Icon
            iconFamily="Ionicons"
            name="search"
            color={isVegMode ? Colors.active : Colors.primary}
            size={20}
          />

          <RollingContent
            interval={3000}
            defaultStyle={false}
            customStyle={homeStyles.textContainer}
          >
            {searchItems?.map((item, index) => (
              <CustomText
                fontSize={12}
                fontFamily="Okra-Medium"
                key={index}
                style={homeStyles.rollingText}
              >
                {item}
              </CustomText>
            ))}
          </RollingContent>
          <Icon
            name="mic-outline"
            iconFamily="Ionicons"
            size={20}
            color={isVegMode ? Colors.active : Colors.primary}
          />
        </TouchableOpacity>

        <Pressable
          style={homeStyles.vegMode}
          onPress={() => dispatch(setVegMode(!isVegMode))}
        >
          <Animated.Text style={[textColorAnimation, homeStyles.animatedText]}>
            VEG
          </Animated.Text>
          <Animated.Text
            style={[textColorAnimation, homeStyles.animatedSubText]}
          >
            Mode
          </Animated.Text>

          <Image
            source={
              isVegMode
                ? require('@assets/icons/switch_on.png')
                : require('@assets/icons/switch_off.png')
            }
            style={homeStyles.switch}
          />
        </Pressable>
      </View>
    </>
  );
};

export default Searchbar;
