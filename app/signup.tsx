import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { auth } from '../firebaseConfig'; //
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'; //
import { useRouter } from 'expo-router'; //
import { Ionicons } from '@expo/vector-icons'; // Expo 內建圖示

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 控制密碼是否顯示
  const router = useRouter();

  const handleSignUp = async () => {
    if (!email || !password || !displayName) {
      Alert.alert("提醒", "所有欄位都要填寫喔！"); //
      return;
    }

    try {
      // 1. 建立帳號 (此步驟完成後 Firebase 已自動幫妳登入)
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // 2. 更新暱稱
      await updateProfile(userCredential.user, {
        displayName: displayName
      });

      // 3. 註冊成功後，不需要再請她登入，直接跳轉回 Profile
      Alert.alert("註冊成功！", `歡迎加入，${displayName}`);
      router.replace('/(tabs)/profile'); 
    } catch (error: any) {
      Alert.alert("註冊失敗", error.message); //
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>加入劍玉大師</Text>
      
      {/* 暱稱欄位 */}
      <TextInput 
        style={styles.input} 
        placeholder="暱稱 (例如：貓貓)" 
        value={displayName}
        onChangeText={setDisplayName} 
      />
      
      {/* 信箱欄位 */}
      <TextInput 
        style={styles.input} 
        placeholder="電子信箱" 
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none" 
      />
      
      {/* 密碼欄位 (含眼睛切換) */}
      <View style={styles.passwordContainer}>
        <TextInput 
          style={styles.passwordInput} 
          placeholder="密碼" 
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword} // 根據狀態決定是否隱藏
        />
        <TouchableOpacity 
          onPress={() => setShowPassword(!showPassword)} 
          style={styles.eyeIcon}
        >
          <Ionicons 
            name={showPassword ? "eye-off-outline" : "eye-outline"} 
            size={20} 
            color="#888" 
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignUp}>
        <Text style={styles.buttonText}>完成註冊並登入</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>返回登入</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 30, color: '#333' },
  input: { borderWidth: 1, borderColor: '#eee', padding: 15, borderRadius: 12, marginBottom: 15, backgroundColor: '#f9f9f9' },
  // 密碼容器與輸入框樣式
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  },
  passwordInput: { flex: 1, padding: 15 },
  eyeIcon: { padding: 10 },
  button: { backgroundColor: '#4ECDC4', padding: 18, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  backButton: { marginTop: 20 },
  backText: { textAlign: 'center', color: '#888' }
});