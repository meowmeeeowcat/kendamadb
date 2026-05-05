import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function SkillChallengeCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>今日練習計畫</Text>
      <View style={styles.content}>
        <View style={styles.placeholderIcon} />
        <View style={styles.textGroup}>
          <Text style={styles.skillName}>專注招式：地球周遊</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '70%' }]} />
          </View>
          <Text style={styles.progressText}>進度：70/100次</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    // 陰影設定
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  content: { flexDirection: 'row', alignItems: 'center' },
  placeholderIcon: { width: 60, height: 60, backgroundColor: '#f0f0f0', borderRadius: 10, marginRight: 15 },
  textGroup: { flex: 1 },
  skillName: { fontSize: 16, marginBottom: 8 },
  progressBarBg: { height: 8, backgroundColor: '#e0e0e0', borderRadius: 4, marginBottom: 4 },
  progressBarFill: { height: '100%', backgroundColor: '#2D7F71', borderRadius: 4 },
  progressText: { fontSize: 12, color: '#666' }
});