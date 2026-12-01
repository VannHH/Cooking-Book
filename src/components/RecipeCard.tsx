import { Pressable, Text, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import RecipeActions from '@/components/RecipeActions';
import { CATEGORY_LABEL } from '@/constants/categories';
import { Recipe } from '@/types/recipe';
import { Palette, radius, spacing, useStyles } from '@/theme';

type Props = { recipe: Recipe; matchLabel?: string };

export default function RecipeCard({ recipe, matchLabel }: Props) {
  const styles = useStyles(createStyles);

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
    >
      <View style={styles.emojiBox}>
        <Text style={styles.emoji}>{recipe.emoji}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.category}>{CATEGORY_LABEL[recipe.category] ?? recipe.category}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {recipe.title}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {recipe.description}
        </Text>
        <Text style={styles.meta}>
          ⏱ {recipe.cookTime} mnt · 👥 {recipe.servings} porsi · {recipe.difficulty}
        </Text>
        {matchLabel ? <Text style={styles.match}>{matchLabel}</Text> : null}
      </View>
      <RecipeActions recipeId={recipe.id} direction="column" />
    </Pressable>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      gap: spacing.md,
    },
    emojiBox: {
      width: 64,
      height: 64,
      borderRadius: radius.md,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emoji: { fontSize: 32 },
    body: { flex: 1, gap: 2 },
    category: { fontSize: 12, color: colors.primary, fontWeight: '600' },
    title: { fontSize: 16, fontWeight: '700', color: colors.text },
    desc: { fontSize: 13, color: colors.muted },
    meta: {
      fontSize: 12,
      color: colors.muted,
      marginTop: spacing.xs,
      textTransform: 'capitalize',
    },
    match: { fontSize: 12, color: colors.primary, fontWeight: '600' },
  });