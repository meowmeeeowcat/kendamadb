import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { MAIN_CATEGORIES } from '../../../constants/skills';
import { Ionicons } from '@expo/vector-icons';

export default function SkillsScreen() {
  const renderItem = ({ item }: { item: typeof MAIN_CATEGORIES[0] }) => (
    // 使用 Link 組件進行跳轉，pathname 指向同資料夾下的 [category]
    <Link 
      href={{
        pathname: "/skills/[category]",
        params: { category: item.title }
      }} 
      asChild
    >
      <TouchableOpacity style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name={item.icon as any} size={32} color="#2D7F71" />
        </View>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Ionicons name="chevron-forward" size={18} color="#CCC" />
      </TouchableOpacity>
    </Link>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={MAIN_CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listPadding}
        numColumns={1} // 也可以改為 2 變成網格狀
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7F6',
  },
  listPadding: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    // 陰影
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  iconContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#E8F2F0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});