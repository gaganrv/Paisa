import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { saveBusiness } from '../services/db';

const SETUP_FLAG = 'PAISA_SETUP_COMPLETED';

export const BusinessSetupScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [form, setForm] = useState({
    businessName: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    gstNumber: '',
    panNumber: '',
    email: '',
    phone: '',
    authorizedSignatory: '',
    terms: '',
  });

  const onSubmit = async () => {
    await saveBusiness(form);
    await AsyncStorage.setItem(SETUP_FLAG, 'true');
    Alert.alert('Setup Complete', 'Business profile has been saved.');
    onComplete();
  };

  return (
    <ResponsiveContainer>
      <Text style={styles.title}>Business Setup</Text>
      {Object.entries(form).map(([key, value]) => (
        <TextInput
          key={key}
          value={value}
          onChangeText={(text) => setForm((prev) => ({ ...prev, [key]: text }))}
          placeholder={key.replace(/([A-Z])/g, ' $1')}
          style={styles.input}
          multiline={key === 'terms' || key === 'address'}
        />
      ))}
      <View style={styles.buttonWrap}>
        <Button title="Save & Continue" onPress={onSubmit} />
      </View>
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  buttonWrap: { marginTop: 8 },
});
