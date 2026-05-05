import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth'; // 修改這一行
import AsyncStorage from '@react-native-async-storage/async-storage'; // 新增這一行
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDDjJ1JPbCdJ9WxC_6ZwwPZeU1k7ppEKhY", // 這是妳之前的金鑰
  authDomain: "kendam.firebaseapp.com",
  projectId: "kendam",
  storageBucket: "kendam.firebasestorage.app",
  messagingSenderId: "418893073080",
  appId: "1:418893073080:web:183a32b95245bd5d85824d",
  measurementId: "G-RLDCR8YSED"
};

// 初始化 Firebase
const app = initializeApp(firebaseConfig);

// 修改 Auth 的初始化方式，讓登入狀態可以被存下來
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);
export default app;