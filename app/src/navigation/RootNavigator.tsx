import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BusinessSetupScreen } from '../screens/BusinessSetupScreen';
import { TabNavigator } from './TabNavigator';

const Stack = createNativeStackNavigator();

export const RootNavigator = ({ setupCompleted, onSetupComplete }: { setupCompleted: boolean; onSetupComplete: () => void }) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    {!setupCompleted ? <Stack.Screen name="BusinessSetup">{() => <BusinessSetupScreen onComplete={onSetupComplete} />}</Stack.Screen> : null}
    <Stack.Screen name="Main" component={TabNavigator} />
  </Stack.Navigator>
);
