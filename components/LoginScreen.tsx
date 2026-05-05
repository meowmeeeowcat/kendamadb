// components/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { auth } from '../firebaseConfig'; // 路徑調整為一層，對應 components 資料夾
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("提醒", "請輸入信箱與密碼喔！");
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // 登入成功時，Firebase 會觸發 onAuthStateChanged，
        // 所以這裡只需要顯示提示，畫面會由 profile.tsx 自動切換
        console.log("登入成功:", userCredential.user.email);
      })
      .catch((error) => {
        Alert.alert("登入失敗", "信箱或密碼錯誤，請再檢查一下喔！");
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>劍玉大師登入</Text>
      
      <TextInput
        style={styles.input}
        placeholder="電子信箱"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="密碼"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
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

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>登入</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]} 
        onPress={() => router.push('/signup')}
      >
        <Text style={styles.buttonText}>註冊新帳號</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#eee', padding: 15, borderRadius: 12, marginBottom: 15, backgroundColor: '#f9f9f9' },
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
  button: { backgroundColor: '#FF6B6B', padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  secondaryButton: { backgroundColor: '#4ECDC4' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});