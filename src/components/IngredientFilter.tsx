import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Palette, radius, spacing, useColors, useStyles } from '@/theme';

type Props = { tags: string[]; onChange: (tags: string[]) => void };

export default function IngredientFilter({ tags, onChange }: Props) {
  const colors = useColors();
  const styles = useStyles(createStyles);
  const [text, setText] = useState('');

  const add = () => {
    const t = text.trim().toLowerCase();
    if (t && !tags.includes(t)) onChange([...tags, t]);
    setText('');
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Bahan yang kamu punya</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Contoh: ayam, telur, bawang putih"
          placeholderTextColor={colors.muted}
          value={text}
          onChangeText={setText}
          onSubmitEditing={add}
          returnKeyType="done"
          autoCapitalize="none"
        />
        <Pressable style={styles.addBtn} onPress={add}>
          <Text style={styles.addText}>Tambah</Text>
        </Pressable>
      </View>

      {tags.length > 0 && (
        <View style={styles.tags}>
          {tags.map((t) => (
            <Pressable
              key={t}
              style={styles.tag}
              onPress={() => onChange(tags.filter((x) => x !== t))}
            >
              <Text style={styles.tagText}>{t} ✕</Text>
            </Pressable>
          ))}
          <Pressable onPress={() => onChange([])}>
            <Text style={styles.clear}>Hapus semua</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    wrap: {
      marginHorizontal: spacing.md,
      marginBottom: spacing.md,
      padding: spacing.md,
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.sm,
    },
    label: { fontWeight: '700', color: colors.text },
    inputRow: { flexDirection: 'row', gap: spacing.sm },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.sm,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      color: colors.text,
    },
    addBtn: {
      backgroundColor: colors.primary,
      borderRadius: radius.sm,
      paddingHorizontal: spacing.md,
      justifyContent: 'center',
    },
    addText: { color: '#fff', fontWeight: '600' },
    tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, alignItems: 'center' },
    tag: {
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: radius.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
    },
    tagText: { color: colors.primary, fontWeight: '500' },
    clear: { color: colors.muted, textDecorationLine: 'underline' },
  });