import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { auth } from '../../firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import LoginScreen from '../../components/LoginScreen';
import UserProfile from '../../components/UserProfile';

export default function ProfileScreen() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 監聽 Firebase 登入狀態
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); // 重點：收到結果後（不論有無 user）關閉載入圖示
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F2F2F7' }}>
        <ActivityIndicator size="large" color="#4ECDC4" />
      </View>
    );
  }

  // 根據狀態顯示：有 user 顯示個人檔案，沒有則顯示登入畫面
  return user ? <UserProfile user={user} /> : <LoginScreen />;
}