import React, { useState } from 'react'; // 新增 useState
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SkillChallengeCard from '../../components/SkillChallengeCard';
import DailyStabilityCard from '../../components/DailyStabilityCard';
import { MOVES_DATA } from '../../constants/skills'; // 引入招式資料庫

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState(''); // 管理搜尋文字

  // 過濾招式邏輯
  const filteredMoves = searchQuery.trim() === '' 
    ? [] 
    : MOVES_DATA.filter(move => 
        move.name.includes(searchQuery) || 
        move.enName.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* 自定義 Header 區域 */}
      <View style={styles.header}>
        <Text style={styles.appName}>Kendama DB</Text>
        
        {/* 搜尋欄位 */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
            <TextInput 
              placeholder="搜尋招式或玩家..." 
              style={styles.searchInput}
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery} // 更新搜尋文字
            />
          </View>
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {searchQuery.length > 0 ? (
          // 搜尋結果顯示區
          <View style={styles.resultsArea}>
            {filteredMoves.map(move => (
              <View key={move.id} style={styles.searchItem}>
                <Text style={styles.moveName}>{move.name}</Text>
                <Text style={styles.moveDetail}>{move.enName}</Text>
              </View>
            ))}
            {filteredMoves.length === 0 && (
              <Text style={styles.emptyText}>找不到「{searchQuery}」相關招式</Text>
            )}
          </View>
        ) : (
          // 原本的卡片
          <>
            <SkillChallengeCard />
            <DailyStabilityCard />
          </>
        )}
        {/* 底部預留空間 */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F8F9F8',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
    backgroundColor: '#F8F9F8',
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 15,
    paddingVertical: 5,
    letterSpacing: -0.5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF0EE',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 44,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  // 新增的搜尋結果樣式
  resultsArea: {
    paddingTop: 5,
  },
  searchItem: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  moveName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D7F71',
  },
  moveDetail: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 30,
  },
});