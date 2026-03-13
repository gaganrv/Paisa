import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View } from 'react-native';
import { initDatabase } from './src/services/db';
import { RootNavigator } from './src/navigation/RootNavigator';

const SETUP_FLAG = 'PAISA_SETUP_COMPLETED';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [setupCompleted, setSetupCompleted] = useState(false);

  useEffect(() => {
    const bootstrap = async () => {
      await initDatabase();
      const flag = await AsyncStorage.getItem(SETUP_FLAG);
      setSetupCompleted(flag === 'true');
      setIsReady(true);
    };

    bootstrap();
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <RootNavigator setupCompleted={setupCompleted} onSetupComplete={() => setSetupCompleted(true)} />
    </NavigationContainer>
  );
}
