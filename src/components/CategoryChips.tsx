import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { CATEGORIES } from '@/constants/categories';
import { Palette, radius, spacing, useStyles } from '@/theme';

type Props = { value: string; onChange: (key: string) => void };

export default function CategoryChips({ value, onChange }: Props) {
  const styles = useStyles(createStyles);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}
    >
      {CATEGORIES.map((c) => {
        const active = c.key === value;
        return (
          <Pressable
            key={c.key}
            onPress={() => onChange(c.key)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{c.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    scroll: { flexGrow: 0 },
    row: { paddingHorizontal: spacing.md, gap: spacing.sm },
    chip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    label: { color: colors.text, fontWeight: '500' },
    labelActive: { color: '#fff' },
  });