import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { SKILLS_DATA, MOVES_DATA, MAIN_CATEGORIES } from '../../../constants/skills';
import { Ionicons } from '@expo/vector-icons';

export default function CategoryDetailScreen() {
  // 1. 取得參數並安全解碼
  const params = useLocalSearchParams();
  const rawCategory = params.category;
  const category = typeof rawCategory === 'string' ? decodeURIComponent(rawCategory) : '';

  const [expandedNodeId, setExpandedNodeId] = useState<string | null>(null);

  // 2. 確保資料抓取正常，增加 .trim() 防止空白字元干擾
  const currentCategory = MAIN_CATEGORIES.find(c => c.title === category);
  const subCategories = SKILLS_DATA.filter(s => s.mainCategory === category);

  const toggleSection = (id: string) => {
    setExpandedNodeId(expandedNodeId === id ? null : id);
  };

  return (
    <View style={styles.mainContainer}>
      <Stack.Screen options={{ title: category || '招式列表' }} />
      
      <ScrollView style={styles.container}>
        {subCategories.length > 0 ? (
          subCategories.map((node) => {
            const moves = MOVES_DATA.filter(m => m.nodeId === node.id);
            const isExpanded = expandedNodeId === node.id;

            return (
              <View key={node.id} style={styles.section}>
                <TouchableOpacity 
                  activeOpacity={0.7}
                  style={styles.nodeHeader} 
                  onPress={() => toggleSection(node.id)}
                >
                  <View style={styles.titleContainer}>
                    <View style={styles.indicator} />
                    <Text style={styles.nodeTitle}>{node.name}</Text>
                    <Text style={styles.moveCount}>({moves.length})</Text>
                  </View>
                  <Ionicons 
                    name={isExpanded ? "chevron-up-circle" : "chevron-down-circle"} 
                    size={24} 
                    color={isExpanded ? "#2D7F71" : "#CCC"} 
                  />
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.movesList}>
                    {moves.map((move) => (
                      <View key={move.id} style={styles.moveItem}>
                        <View style={styles.moveTitleRow}>
                          <Text style={styles.moveName}>{move.name}</Text>
                          <Text style={styles.langName}>{move.jpName}</Text>
                        </View>
                        <Text style={styles.enNameText}>{move.enName}</Text>
                        <View style={styles.descBadge}>
                          <Text style={styles.description}>{move.description}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>找不到「{category}」的分類資料</Text>
            <Text style={styles.emptySubText}>請檢查 constants/skills.ts 中的字串是否一致</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#F5F7F6' },
  container: { flex: 1, padding: 16 },
  section: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#EEE' },
  nodeHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  titleContainer: { flexDirection: 'row', alignItems: 'center' },
  indicator: { width: 4, height: 18, backgroundColor: '#2D7F71', borderRadius: 2, marginRight: 10 },
  nodeTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  moveCount: { fontSize: 14, color: '#999', marginLeft: 8 },
  movesList: { paddingHorizontal: 16, paddingBottom: 8, backgroundColor: '#FAFAFA', borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  moveItem: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  moveTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  moveName: { fontSize: 17, fontWeight: '600', color: '#2D7F71' },
  langName: { fontSize: 13, color: '#666' },
  enNameText: { fontSize: 12, color: '#999', marginBottom: 8, fontStyle: 'italic' },
  descBadge: { backgroundColor: '#FFF', padding: 10, borderRadius: 8, borderLeftWidth: 3, borderLeftColor: '#E0E0E0' },
  description: { fontSize: 14, color: '#555', lineHeight: 20 },
  emptyContainer: { flex: 1, alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 16, color: '#666', fontWeight: 'bold' },
  emptySubText: { fontSize: 14, color: '#999', marginTop: 8 }
});