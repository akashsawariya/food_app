import {
  View,
  Text,
  StatusBar,
  Platform,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { loginStyles } from '@unistyles/authStyles';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import CustomText from '@components/global/CustomText';
import BreakerText from '@components/ui/BreakerText';
import PhoneInput from '@components/ui/PhoneInput';
import { resetAndNavigate } from '@utils/NavigationUtils';
import SocialLogin from '@components/ui/SocialLogin';
import useKeyboardOffsetHeight from '@utils/useKeyboardOffsetHeight';

const LoginScreen = () => {
  const animatedValue = useSharedValue(0);
  // const animatedValue = useRef(new Animated.Value(0)).current;
  const keyboardOffsetHeight = useKeyboardOffsetHeight();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  console.log('keyboardOffsetHeight', keyboardOffsetHeight);

  useEffect(() => {
    if (keyboardOffsetHeight == 0) {
      animatedValue.value = withTiming(0, { duration: 500 });
    } else {
      animatedValue.value = withTiming(-keyboardOffsetHeight * 0.25, {
        duration: 500,
      });
    }
  }, [keyboardOffsetHeight]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: animatedValue.value }],
    };
  });

  const handleLogin = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      resetAndNavigate('UserBottomTab');
    }, 2000);
  };

  return (
    <View style={loginStyles.container}>
      <StatusBar hidden={Platform.OS !== 'android'} />
      <View style={loginStyles.coverWrapper}>
        <Image
          source={require('@assets/images/login.png')}
          style={loginStyles.cover}
        />
      </View>

      <Animated.ScrollView
        bounces={false}
        keyboardShouldPersistTaps={'handled'}
        keyboardDismissMode={'on-drag'}
        contentContainerStyle={loginStyles.bottomContainer}
        style={animatedStyle}
      >
        <CustomText
          fontFamily="Okra-Bold"
          variant="h2"
          style={loginStyles.title}
        >
          India's #1 Food Delivery and Dining App
        </CustomText>

        <BreakerText text="Log in or Sign up" />
        <PhoneInput
          onBlur={() => { }}
          onFocus={() => { }}
          value={phone}
          onChangeText={setPhone}
        />

        <TouchableOpacity
          style={loginStyles.buttonContainer}
          disabled={loading}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator size={'small'} color={'#fff'} />
          ) : (
            <CustomText variant="h5" fontFamily="Okra-Medium" color={'#fff'}>
              Continue
            </CustomText>
          )}
        </TouchableOpacity>

        <BreakerText text="or" />
        <SocialLogin />
      </Animated.ScrollView>

      <View style={loginStyles.footer}>
        <CustomText>By continuing, you agree to our</CustomText>
        <View style={loginStyles.footerTextContainer}>
          <CustomText style={loginStyles.footerText}>
            Terms of Services
          </CustomText>
          <CustomText style={loginStyles.footerText}>Privacy Policy</CustomText>
          <CustomText style={loginStyles.footerText}>
            Content Policies
          </CustomText>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;















