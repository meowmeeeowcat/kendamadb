import { Stack } from 'expo-router';

export default function SkillsLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: '招式分類' }} />
      <Stack.Screen name="[category]" options={{ title: '招式列表' }} />
    </Stack>
  );
}