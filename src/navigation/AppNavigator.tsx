import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen      from '../screens/SplashScreen';
import WelcomeScreen     from '../screens/WelcomeScreen';
import LoginScreen       from '../screens/LoginScreen';
import CreateAccountScreen from '../screens/CreateAccountScreen';
import VerifyOTPScreen   from '../screens/VerifyOTPScreen';
import CompleteProfileScreen from '../screens/CompleteProfileScreen';
import HomeDashboardScreen from '../screens/HomeDashboardScreen';

export type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  CreateAccount: undefined;
  VerifyOTP: { contact: string };
  CompleteProfile: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
        <Stack.Screen name="Splash"          component={SplashScreen} />
        <Stack.Screen name="Welcome"         component={WelcomeScreen} />
        <Stack.Screen name="Login"           component={LoginScreen} />
        <Stack.Screen name="CreateAccount"   component={CreateAccountScreen} />
        <Stack.Screen name="VerifyOTP"       component={VerifyOTPScreen} />
        <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
        <Stack.Screen name="Home"            component={HomeDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}