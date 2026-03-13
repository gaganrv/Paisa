import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput } from 'react-native';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { quotationHtml } from '../pdf/templates';
import { getBusiness, getQuotations, saveQuotation } from '../services/db';
import { generateAndSharePdf } from '../services/pdf';
import { formatAutoNumber } from '../utils/calculations';
import { Business, Quotation } from '../types/models';

export const QuotationsScreen = () => {
  const [rows, setRows] = useState<Quotation[]>([]);
  const [business, setBusiness] = useState<Business | null>(null);
  const [form, setForm] = useState({ date: '', validUntilDate: '', customerName: '', customerAddress: '', projectDescription: '', subtotal: 0, tax: 0, otherCharges: 0 });

  const load = async () => {
    const [quotations, biz] = await Promise.all([getQuotations(), getBusiness()]);
    setRows(quotations);
    setBusiness(biz);
  };

  useEffect(() => { load(); }, []);

  const createQuotation = async () => {
    const quotation: Quotation = {
      ...form,
      quotationNumber: formatAutoNumber('QT', rows.length + 1),
      finalTotal: form.subtotal + form.tax + form.otherCharges,
    };
    await saveQuotation(quotation);
    if (business) await generateAndSharePdf(quotationHtml(business, quotation), quotation.quotationNumber);
    Alert.alert('Quotation saved', quotation.quotationNumber);
    load();
  };

  return (
    <ResponsiveContainer>
      <Text style={styles.title}>Quotation Generator</Text>
      {Object.entries(form).map(([k, v]) => (
        <TextInput key={k} style={styles.input} value={String(v)} placeholder={k} onChangeText={(text) => setForm((p) => ({ ...p, [k]: ['subtotal', 'tax', 'otherCharges'].includes(k) ? Number(text) || 0 : text }))} />
      ))}
      <Button title="Create Quotation & Export PDF" onPress={createQuotation} />
      <FlatList data={rows} keyExtractor={(q) => String(q.id)} renderItem={({ item }) => <Text style={styles.list}>{item.quotationNumber} • ₹{item.finalTotal.toFixed(2)}</Text>} />
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  list: { paddingVertical: 8, borderBottomWidth: 1, borderColor: '#e5e7eb' },
});
