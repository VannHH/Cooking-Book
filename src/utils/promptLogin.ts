import { Alert, Platform } from 'react-native';
import { router } from 'expo-router';

const MESSAGE = 'Masuk atau daftar dulu untuk menyimpan resep dan progres.';

export function promptLogin() {
  // Alert.alert tidak berfungsi di web, jadi pakai konfirmasi bawaan browser
  if (Platform.OS === 'web') {
    if (window.confirm(`${MESSAGE}\n\nBuka halaman Profil?`)) {
      router.navigate('/profile');
    }
    return;
  }

  Alert.alert('Perlu masuk', MESSAGE, [
    { text: 'Nanti', style: 'cancel' },
    { text: 'Ke Profil', onPress: () => router.navigate('/profile') },
  ]);
}