import {
  View,
  Text,
  ViewStyle,
  Animated,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { RV } from '@unistyles/unistyles';

interface ScalePressProps {
  onPress?: () => void;
  onLongPress?: () => void;
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  index?: any;
  state?: any;
}

const ScalePress = ({
  onLongPress,
  onPress,
  children,
  style,
  index,
  state,
}: ScalePressProps) => {
  const scaleValue = new Animated.Value(1);

  const onPressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };
  const onPressOut = () => {
    Animated.timing(scaleValue, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressOut={onPressOut}
      onLongPress={onLongPress}
      onPressIn={onPressIn}
      activeOpacity={1}
      style={{
        ...style,
        //     // borderColor: 'red',
        //     // borderWidth: 1,
        // width: RV(40),
        // height: RV(40),
      }}
      // style={[
      //   style,
      // { flex: 1 },
      // width: RV(40),
      // height: RV(40),
      // ...(index === state.routes.length - 1 ? { marginRight: 0 } : {}),
      // ]}
    >
      <Animated.View
        style={{
          transform: [{ scale: scaleValue }],
          width: '100%',
          // flex: 1,
          // backgroundColor: 'aqua',
          // width: RV(50),
          // height: RV(40),
          // justifyContent: 'center',
          // alignItems: 'center',
        }}
      >
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

export default ScalePress;
