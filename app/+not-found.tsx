import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>找不到頁面</Text>
        <Link href="/">
          <Text style={{ color: 'blue' }}>回到首頁</Text>
        </Link>
      </View>
    </>
  );
}