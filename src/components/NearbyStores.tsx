import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { openNearbyStores } from '@/utils/maps';
import { Palette, radius, spacing, useColors, useStyles } from '@/theme';

const PLACES = [
  { label: 'Supermarket', keyword: 'supermarket' },
  { label: 'Pasar', keyword: 'pasar' },
  { label: 'Minimarket', keyword: 'minimarket' },
];

export default function NearbyStores() {
  const colors = useColors();
  const styles = useStyles(createStyles);
  const [error, setError] = useState<string | null>(null);

  const open = async (keyword: string) => {
    setError(null);
    const ok = await openNearbyStores(keyword);
    if (!ok) setError('Tidak bisa membuka Google Maps di perangkat ini.');
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Kurang bahan?</Text>
      <Text style={styles.subtitle}>Cari tempat belanja terdekat lewat Google Maps.</Text>

      <View style={styles.row}>
        {PLACES.map((p) => (
          <Pressable key={p.keyword} style={styles.btn} onPress={() => open(p.keyword)}>
            <Ionicons name="location" size={16} color={colors.primary} />
            <Text style={styles.btnText}>{p.label}</Text>
          </Pressable>
        ))}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    card: {
      marginTop: spacing.md,
      padding: spacing.md,
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.sm,
    },
    title: { fontWeight: '700', color: colors.text },
    subtitle: { color: colors.muted, fontSize: 13 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xs },
    btn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    btnText: { color: colors.primary, fontWeight: '600' },
    error: { color: colors.danger, fontSize: 13 },
  });