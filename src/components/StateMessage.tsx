import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Palette, radius, spacing, useStyles } from '@/theme';

type Props = {
  emoji: string;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export default function StateMessage({ emoji, title, message, actionLabel, onAction }: Props) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.wrap}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Pressable style={styles.btn} onPress={onAction}>
          <Text style={styles.btnText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    wrap: { alignItems: 'center', padding: spacing.xl, gap: spacing.sm },
    emoji: { fontSize: 48 },
    title: { fontSize: 17, fontWeight: '700', color: colors.text, textAlign: 'center' },
    message: { color: colors.muted, textAlign: 'center' },
    btn: {
      marginTop: spacing.md,
      backgroundColor: colors.primary,
      borderRadius: radius.md,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    btnText: { color: '#fff', fontWeight: '600' },
  });