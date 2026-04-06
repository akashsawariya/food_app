import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Image,
  Platform,
} from 'react-native';
import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSharedState } from './SharedContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { Colors, screenWidth } from '@unistyles/Constants';
import { tabStyles } from '@unistyles/tabStyles';
import ScalePress from '@components/ui/ScalePress';
import {
  DeliveryTabIcon,
  DiningTabIcon,
  LiveTabIcon,
  ReorderTabIcon,
} from './TabIcon';
import { useAppSelector } from '@states/reduxHook';

const CustomTabBar = ({ state, navigation }: BottomTabBarProps) => {
  const isVegMode = useAppSelector(state => state.user.isVegMode);
  const { scrollY } = useSharedState();
  const bottom = useSafeAreaInsets();

  //   console.log('Hello', screenWidth);

  const isLiveTabfocused = state.routes[state.index]?.name === 'Live';

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY:
            scrollY.value === 1
              ? withTiming(100, { duration: 300 })
              : withTiming(0, { duration: 300 }),
        },
      ],
    };
  });

  const indicatorSyle = useAnimatedStyle(() => {
    const baseLeft = 10;
    let slideValue = state.index == 3 ? 0.23 : 0.24;
    console.log(baseLeft + slideValue * screenWidth * slideValue);
    return {
      left: withTiming(baseLeft + state.index * screenWidth * slideValue),
    };
  });

  return (
    <>
      <Animated.View
        style={[
          tabStyles.tabBarContainer,
          animatedStyle,
          {
            paddingBottom: bottom.bottom,
            backgroundColor: isLiveTabfocused ? Colors.dark : Colors.background,
          },
        ]}
      >
        <View style={tabStyles.tabContainer}>
          {state?.routes?.map((route, index) => {
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route?.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route?.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <ScalePress
                onPress={onPress}
                onLongPress={onLongPress}
                key={index}
                style={[
                  tabStyles.tabItem,
                  isFocused ? tabStyles.focusedTabItem : {},
                ]}
                index={index}
                state={state}
              >
                {route?.name === 'Delivery' && (
                  <DeliveryTabIcon focused={isFocused} />
                )}
                {route?.name === 'Reorder' && (
                  <ReorderTabIcon focused={isFocused} />
                )}
                {route?.name === 'Dining' && (
                  <DiningTabIcon focused={isFocused} />
                )}
                {route?.name === 'Live' && <LiveTabIcon focused={isFocused} />}
              </ScalePress>
            );
          })}
          <View style={tabStyles.verticalLine} />
        </View>
        <Animated.View
          style={[
            tabStyles.slidingIndicator,
            indicatorSyle,
            {
              backgroundColor: isLiveTabfocused
                ? '#fff'
                : isVegMode
                ? Colors.active
                : Colors.primary,
            },
          ]}
        />
        <TouchableOpacity
          activeOpacity={0.9}
          style={tabStyles.groceryLogoContainer}
          onPress={() => {
            Alert.alert('Please like and subscribe!');
          }}
        >
          <Image
            source={require('@assets/icons/grocery.png')}
            style={tabStyles.groceryLogo}
          />
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

export default CustomTabBar;
