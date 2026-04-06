import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FC } from 'react';
import { Text, View } from 'react-native';
import SplashScreen from '@features/auth/SplashScreen';
import LoginScreen from '@features/auth/LoginScreen';
import { navigationRef } from '@utils/NavigationUtils';
import UserBottomTab from '@features/tabs/UserBottomTab';
import AnimatedTab from '@features/tabs/AnimatedTab';
import RestaurantScreen from '@features/restaurants/RestaurantScreen';

const Stack = createNativeStackNavigator();

const Navigation: FC = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="RestuarantScreen" component={RestaurantScreen} />
        <Stack.Screen
          options={{ animation: 'fade' }}
          name="LoginScreen"
          component={LoginScreen}
        />
        <Stack.Screen
          options={{ animation: 'fade' }}
          name="UserBottomTab"
          component={AnimatedTab}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
