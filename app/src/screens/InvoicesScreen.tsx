import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { invoiceHtml } from '../pdf/templates';
import { getBusiness, getInvoices, saveInvoice } from '../services/db';
import { generateAndSharePdf } from '../services/pdf';
import { computeInvoiceTotals, formatAutoNumber, getItemAmount } from '../utils/calculations';
import { Business, Invoice, LineItem } from '../types/models';

export const InvoicesScreen = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [business, setBusiness] = useState<Business | null>(null);
  const [item, setItem] = useState<LineItem>({ description: '', hsnCode: '', quantity: 1, rate: 0, amount: 0 });
  const [form, setForm] = useState({ customerName: '', customerAddress: '', customerGSTIN: '', paymentDueDate: '', paymentMode: '', gstRate: 9 });

  const load = async () => {
    const [invoiceRows, biz] = await Promise.all([getInvoices(), getBusiness()]);
    setInvoices(invoiceRows);
    setBusiness(biz);
  };

  useEffect(() => { load(); }, []);

  const onCreateInvoice = async () => {
    const line = { ...item, amount: getItemAmount(item.quantity, item.rate) };
    const totals = computeInvoiceTotals([line], form.gstRate);
    const invoice: Invoice = {
      ...form,
      invoiceNumber: formatAutoNumber('INV', invoices.length + 1),
      ...totals,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    await saveInvoice(invoice, [line]);
    if (business) {
      await generateAndSharePdf(invoiceHtml(business, invoice, [line]), invoice.invoiceNumber);
    }
    Alert.alert('Saved', `Invoice ${invoice.invoiceNumber} created`);
    load();
  };

  return (
    <ResponsiveContainer>
      <Text style={styles.title}>Invoice Generator</Text>
      {Object.entries(form).map(([k, v]) => (
        <TextInput key={k} value={String(v)} style={styles.input} placeholder={k} onChangeText={(text) => setForm((p) => ({ ...p, [k]: k === 'gstRate' ? Number(text) : text }))} />
      ))}
      <Text style={styles.subtitle}>Item</Text>
      <TextInput style={styles.input} placeholder="Description" value={item.description} onChangeText={(text) => setItem((p) => ({ ...p, description: text }))} />
      <TextInput style={styles.input} placeholder="HSN Code" value={item.hsnCode} onChangeText={(text) => setItem((p) => ({ ...p, hsnCode: text }))} />
      <TextInput style={styles.input} placeholder="Quantity" keyboardType="numeric" value={String(item.quantity)} onChangeText={(text) => setItem((p) => ({ ...p, quantity: Number(text) || 0 }))} />
      <TextInput style={styles.input} placeholder="Rate" keyboardType="numeric" value={String(item.rate)} onChangeText={(text) => setItem((p) => ({ ...p, rate: Number(text) || 0 }))} />
      <Button title="Create Invoice & Export PDF" onPress={onCreateInvoice} />
      <FlatList data={invoices} keyExtractor={(inv) => String(inv.id)} renderItem={({ item: inv }) => <Text style={styles.list}>{inv.invoiceNumber} • ₹{inv.grandTotal.toFixed(2)}</Text>} />
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { fontWeight: '600', marginTop: 6 },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  list: { paddingVertical: 8, borderBottomWidth: 1, borderColor: '#e5e7eb' },
});
