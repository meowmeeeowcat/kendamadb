import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, StatusBar } from 'react-native';
// 改用這個套件來解決 SafeArea 警告
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { auth } from '../firebaseConfig';
import { signOut } from 'firebase/auth';
import { Ionicons } from '@expo/vector-icons';

interface UserProfileProps {
  user: any;
}

export default function UserProfile({ user }: UserProfileProps) {
  // 如果 user 真的完全沒傳進來，先顯示空白或載入中，防止後面讀取屬性時崩潰
  if (!user) {
    return (
      <View style={[styles.safeContainer, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>載入中...</Text>
      </View>
    );
  }

  const handleLogout = () => {
    Alert.alert(
      "登出確認",
      "確定要離開嗎？",
      [
        { text: "取消", style: "cancel" },
        { text: "登出", style: "destructive", onPress: () => signOut(auth) }
      ]
    );
  };

  const completedTricks = 0;
  const totalTricks = 67;
  const progress = (completedTricks / totalTricks) * 100;

  return (
    <SafeAreaProvider>
      {/* edges 代表只在頂部留安全區，左右與底部正常 */}
      <SafeAreaView style={styles.safeContainer} edges={['top']}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* 個人資訊卡片 - 使用 ?. 保護 */}
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'M'}
              </Text>
            </View>
            <Text style={styles.userName}>{user?.displayName || '劍玉愛好者'}</Text>
            <Text style={styles.userEmail}>{user?.email || '未提供信箱'}</Text>
          </View>

          {/* 劍玉成就進度 */}
          <View style={styles.statsSection}>
            <View style={styles.sectionHeader}>
              <Ionicons name="trophy-outline" size={20} color="#FFD700" />
              <Text style={styles.sectionTitle}>劍玉大師之路</Text>
            </View>
            
            <View style={styles.progressCard}>
              <View style={styles.progressInfo}>
                <Text style={styles.progressText}>總體進度</Text>
                <Text style={styles.progressCount}>{completedTricks} / {totalTricks}</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.motivationalText}>
                今天也是練習的好日子！
              </Text>
            </View>
          </View>

          {/* 功能選單 */}
          <View style={styles.menuSection}>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="settings-outline" size={22} color="#555" />
              <Text style={styles.menuText}>帳號設定</Text>
              <Ionicons name="chevron-forward-outline" size={18} color="#ccc" />
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
              <Text style={[styles.menuText, { color: '#FF6B6B' }]}>登出帳號</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#F2F2F7' },
  scrollContent: { padding: 20 }, // 將 padding 移到這裡，避免 SafeAreaView 被擠壓
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#1C1C1E' },
  userEmail: { fontSize: 14, color: '#8E8E93', marginTop: 5 },
  statsSection: { marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 8, color: '#1C1C1E' },
  progressCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    elevation: 2,
  },
  progressInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressText: { fontSize: 16, color: '#3A3A3C', fontWeight: '500' },
  progressCount: { fontSize: 16, color: '#4ECDC4', fontWeight: 'bold' },
  progressBarBg: { height: 10, backgroundColor: '#E5E5EA', borderRadius: 5, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#4ECDC4' },
  motivationalText: { marginTop: 12, fontSize: 13, color: '#8E8E93', fontStyle: 'italic' },
  menuSection: { backgroundColor: '#fff', borderRadius: 15, overflow: 'hidden' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  menuText: { flex: 1, fontSize: 16, marginLeft: 15, color: '#3A3A3C' }
});