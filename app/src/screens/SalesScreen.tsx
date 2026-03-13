import React, { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput } from 'react-native';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { getSales, saveSale } from '../services/db';
import { SaleTransaction } from '../types/models';

export const SalesScreen = () => {
  const [rows, setRows] = useState<SaleTransaction[]>([]);
  const [form, setForm] = useState({ productOrService: '', amount: 0, date: '', paymentMethod: '' });

  const load = () => getSales().then(setRows);
  useEffect(() => { load(); }, []);

  const onAdd = async () => {
    await saveSale(form);
    setForm({ productOrService: '', amount: 0, date: '', paymentMethod: '' });
    load();
  };

  return (
    <ResponsiveContainer>
      <Text style={styles.title}>Sales Tracking</Text>
      {Object.entries(form).map(([k, v]) => (
        <TextInput key={k} style={styles.input} value={String(v)} placeholder={k} onChangeText={(text) => setForm((p) => ({ ...p, [k]: k === 'amount' ? Number(text) || 0 : text }))} />
      ))}
      <Button title="Add Sale" onPress={onAdd} />
      <FlatList data={rows} keyExtractor={(s) => String(s.id)} renderItem={({ item }) => <Text style={styles.list}>{item.productOrService} • ₹{item.amount} • {item.date}</Text>} />
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  list: { paddingVertical: 8, borderBottomWidth: 1, borderColor: '#e5e7eb' },
});
