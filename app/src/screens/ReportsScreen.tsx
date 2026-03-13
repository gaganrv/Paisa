import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { getReports } from '../services/db';

export const ReportsScreen = () => {
  const [stats, setStats] = useState({ weeklyRevenue: 0, monthlyRevenue: 0, netProfit: 0, invoiceCount: 0 });
  useEffect(() => {
    getReports().then((data) => data && setStats(data));
  }, []);

  return (
    <ResponsiveContainer>
      <Text style={styles.title}>Reports & Analytics</Text>
      <Text>Weekly Revenue: ₹{stats.weeklyRevenue.toFixed(2)}</Text>
      <Text>Monthly Revenue: ₹{stats.monthlyRevenue.toFixed(2)}</Text>
      <Text>Net Profit: ₹{stats.netProfit.toFixed(2)}</Text>
      <Text>Invoice Count: {stats.invoiceCount}</Text>
      <BarChart
        data={{ labels: ['W', 'M', 'P', 'I'], datasets: [{ data: [stats.weeklyRevenue, stats.monthlyRevenue, stats.netProfit, stats.invoiceCount] }] }}
        width={Math.min(Dimensions.get('window').width * 0.9, 860)}
        height={220}
        fromZero
        chartConfig={{ backgroundGradientFrom: '#0f766e', backgroundGradientTo: '#115e59', color: () => '#fff', labelColor: () => '#fff' }}
        style={{ borderRadius: 12 }}
      />
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700' },
});
