import { ColorValue } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

// Helper ikon: color dipaksa menjadi string karena Ionicons tidak menerima null
const tabIcon =
  (name: IconName) =>
  ({ color, size }: { color: ColorValue; size: number }) => (
    <Ionicons name={name} size={size} color={color as string} />
  );

export default function TabsLayout() {
  const colors = useColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Resep', tabBarIcon: tabIcon('restaurant') }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favorit', tabBarIcon: tabIcon('heart') }} />
      <Tabs.Screen name="bookmarks" options={{ title: 'Simpan', tabBarIcon: tabIcon('bookmark') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil', tabBarIcon: tabIcon('person') }} />
    </Tabs>
  );
}