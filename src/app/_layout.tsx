import { useColorScheme } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { QueryClient } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { AuthProvider } from '@/hooks/useAuth';
import { UserDataProvider } from '@/hooks/useUserData';
import { useColors, useIsDark } from '@/theme';

const DAY = 1000 * 60 * 60 * 24;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 * 5, gcTime: DAY * 7, retry: 1 },
  },
});

const persister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'resep-query-cache',
});

export default function RootLayout() {
  const isDark = useIsDark();
  const colors = useColors();

  const base = isDark ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: DAY * 7,
        buster: 'v3', // naikkan jika struktur data resep berubah
        dehydrateOptions: {
          shouldDehydrateQuery: (q) =>
            q.state.status === 'success' && q.queryKey[0] === 'recipes',
        },
      }}
    >
      <AuthProvider>
        <UserDataProvider>
          <ThemeProvider value={navTheme}>
            <StatusBar style="auto" />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen
                name="recipe/[id]"
                options={{ headerShown: true, title: 'Resep' }}
              />
            </Stack>
          </ThemeProvider>
        </UserDataProvider>
      </AuthProvider>
    </PersistQueryClientProvider>
  );
}