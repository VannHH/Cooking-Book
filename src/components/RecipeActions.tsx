import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUserData } from '@/hooks/useUserData';
import { spacing, useColors } from '@/theme';

type Props = { recipeId: string; size?: number; direction?: 'row' | 'column' };

export default function RecipeActions({ recipeId, size = 22, direction = 'row' }: Props) {
  const colors = useColors();
  const { isFavorite, isBookmarked, toggleFavorite, toggleBookmark } = useUserData();
  const fav = isFavorite(recipeId);
  const saved = isBookmarked(recipeId);

  return (
    <View style={[styles.wrap, { flexDirection: direction }]}>
      <Pressable hitSlop={8} onPress={() => toggleFavorite(recipeId)}>
        <Ionicons
          name={fav ? 'heart' : 'heart-outline'}
          size={size}
          color={fav ? colors.danger : colors.muted}
        />
      </Pressable>
      <Pressable hitSlop={8} onPress={() => toggleBookmark(recipeId)}>
        <Ionicons
          name={saved ? 'bookmark' : 'bookmark-outline'}
          size={size}
          color={saved ? colors.primary : colors.muted}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md, alignItems: 'center' },
});