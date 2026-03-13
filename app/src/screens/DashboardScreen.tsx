import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { getReports } from '../services/db';

export const DashboardScreen = () => {
  const [stats, setStats] = useState({ weeklyRevenue: 0, monthlyRevenue: 0, netProfit: 0, invoiceCount: 0 });

  useEffect(() => {
    getReports().then((data) => data && setStats(data));
  }, []);

  return (
    <ResponsiveContainer>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.card}><Text>Today's Sales</Text><Text style={styles.value}>₹{stats.weeklyRevenue.toFixed(2)}</Text></View>
      <View style={styles.card}><Text>Weekly Revenue</Text><Text style={styles.value}>₹{stats.weeklyRevenue.toFixed(2)}</Text></View>
      <View style={styles.card}><Text>Monthly Revenue</Text><Text style={styles.value}>₹{stats.monthlyRevenue.toFixed(2)}</Text></View>
      <View style={styles.card}><Text>Net Profit</Text><Text style={styles.value}>₹{stats.netProfit.toFixed(2)}</Text></View>
      <View style={styles.card}><Text>Invoices Generated</Text><Text style={styles.value}>{stats.invoiceCount}</Text></View>
      <LineChart
        data={{
          labels: ['Week', 'Month', 'Profit'],
          datasets: [{ data: [stats.weeklyRevenue, stats.monthlyRevenue, stats.netProfit] }],
        }}
        width={Math.min(Dimensions.get('window').width * 0.9, 860)}
        height={220}
        chartConfig={{
          backgroundColor: '#2563eb',
          backgroundGradientFrom: '#2563eb',
          backgroundGradientTo: '#1e40af',
          decimalPlaces: 0,
          color: () => '#fff',
          labelColor: () => '#fff',
        }}
        bezier
        style={{ borderRadius: 12 }}
      />
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#e5e7eb' },
  value: { marginTop: 4, fontWeight: '700', fontSize: 18 },
});
