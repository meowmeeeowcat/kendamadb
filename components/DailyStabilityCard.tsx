import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DailyStabilityCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>今日境界的穩固</Text>
      <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>隨機招式載入中...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  placeholderContainer: { height: 100, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f9f9f9', borderRadius: 10 },
  placeholderText: { color: '#999' }
});