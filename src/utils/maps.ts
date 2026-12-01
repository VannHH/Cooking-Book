import { Linking } from 'react-native';

// Mengembalikan true jika berhasil membuka Google Maps (aplikasi atau browser).
// URL ini universal: Android/iOS membuka aplikasi Maps jika ada, web membuka tab baru.
export async function openNearbyStores(keyword: string): Promise<boolean> {
  const query = encodeURIComponent(`${keyword} terdekat`);
  const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
  try {
    await Linking.openURL(url);
    return true;
  } catch {
    return false;
  }
}