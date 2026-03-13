import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, Button, StyleSheet, Text, TextInput } from 'react-native';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { getBusiness, getInvoices, getQuotations, getSales, resetDatabase, updateBusinessTerms } from '../services/db';
import { generateAndSharePdf } from '../services/pdf';

const SETUP_FLAG = 'PAISA_SETUP_COMPLETED';

export const SettingsScreen = () => {
  const [terms, setTerms] = useState('');

  const saveTerms = async () => {
    await updateBusinessTerms(terms);
    Alert.alert('Updated', 'Terms and conditions updated.');
  };

  const resetAll = async () => {
    await resetDatabase();
    await AsyncStorage.removeItem(SETUP_FLAG);
    Alert.alert('Reset complete', 'Restart app to show setup screen again.');
  };

  const exportBackup = async () => {
    const [business, invoices, quotations, sales] = await Promise.all([getBusiness(), getInvoices(), getQuotations(), getSales()]);
    const html = `<pre>${JSON.stringify({ business, invoices, quotations, sales }, null, 2)}</pre>`;
    await generateAndSharePdf(html, 'paisa-backup');
  };

  return (
    <ResponsiveContainer>
      <Text style={styles.title}>Settings</Text>
      <TextInput style={styles.input} placeholder="Default Terms and Conditions" value={terms} onChangeText={setTerms} multiline />
      <Button title="Save Terms" onPress={saveTerms} />
      <Button title="Export Data Backup" onPress={exportBackup} />
      <Button title="Reset App Data" color="#dc2626" onPress={resetAll} />
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
});
