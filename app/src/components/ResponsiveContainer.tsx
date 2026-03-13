import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions } from 'react-native';

export const ResponsiveContainer = ({ children }: { children: ReactNode }) => {
  const { width } = useWindowDimensions();
  const maxWidth = width > 900 ? 900 : width > 600 ? '92%' : '96%';

  return (
    <ScrollView contentContainerStyle={[styles.wrapper, { width: maxWidth }]}> 
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'center',
    paddingVertical: 16,
    gap: 12,
  },
});
