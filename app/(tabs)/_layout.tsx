import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Expo 內建圖示庫

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // 1. 設定選中時的顏色（參考圖片中的綠色）
        tabBarActiveTintColor: '#2D7F71',
        // 2. 設定未選中時的顏色
        tabBarInactiveTintColor: '#8E8E93',
        // 3. 隱藏上方預設的標題列（因為首頁會自定義 Header）
        headerShown: false,
        tabBarShowLabel: true, // 強制加入這一行 (布林值)
        tabBarHideOnKeyboard: true, // 強制加入這一行 (布林值)
        // 4. 設定底部導覽列的樣式
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F0F0F0',
          height: 60,
          paddingBottom: 8,
        },
      }}
    >
      {/* 1. 首頁 (index.tsx) */}
      <Tabs.Screen
        name="index"
        options={{
          title: '首頁',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
          ),
        }}
      />

      {/* 2. 招式庫 (skills.tsx) */}
      <Tabs.Screen
        name="skills"
        options={{
          title: '招式庫',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'book' : 'book-outline'} size={24} color={color} />
          ),
        }}
      />

      {/* 3. 挑戰賽 (challenges.tsx) */}
      <Tabs.Screen
        name="challenges"
        options={{
          title: '挑戰賽',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'trophy' : 'trophy-outline'} size={24} color={color} />
          ),
        }}
      />

      {/* 4. 個人成就 (profile.tsx) */}
      <Tabs.Screen
        name="profile"
        options={{
          title: '個人成就',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}