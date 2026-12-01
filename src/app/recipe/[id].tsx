import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import RecipeActions from '@/components/RecipeActions';
import { DetailSkeleton } from '@/components/Skeleton';
import StateMessage from '@/components/StateMessage';
import { CATEGORY_LABEL } from '@/constants/categories';
import { useAuth } from '@/hooks/useAuth';
import { useProgress } from '@/hooks/useProgress';
import { useRecipe } from '@/hooks/useRecipes';
import { Palette, radius, spacing, useColors, useStyles } from '@/theme';
import NearbyStores from '@/components/NearbyStores';

export default function RecipeDetailScreen() {
  const colors = useColors();
  const styles = useStyles(createStyles);

  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const { data: recipe, isLoading } = useRecipe(id);
  const { completedSteps, checkedIngredients, toggleStep, toggleIngredient, reset } =
    useProgress(id);

  const steps = useMemo(
    () => (recipe ? recipe.steps.slice().sort((a, b) => a.order - b.order) : []),
    [recipe]
  );

  if (isLoading) return <DetailSkeleton />;

  if (!recipe) {
    return (
      <StateMessage
        emoji="🤔"
        title="Resep tidak ditemukan"
        actionLabel="Kembali"
        onAction={() => router.back()}
      />
    );
  }

  const doneCount = steps.filter((s) => completedSteps.includes(s.order)).length;
  const total = steps.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const hasProgress = completedSteps.length > 0 || checkedIngredients.length > 0;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen
        options={{
          title: recipe.title,
          headerRight: () => <RecipeActions recipeId={recipe.id} />,
        }}
      />

      <View style={styles.hero}>
        <Text style={styles.emoji}>{recipe.emoji}</Text>
      </View>

      <Text style={styles.category}>{CATEGORY_LABEL[recipe.category] ?? recipe.category}</Text>
      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.desc}>{recipe.description}</Text>

      <View style={styles.metaRow}>
        <Meta label="Waktu" value={`${recipe.cookTime} mnt`} />
        <Meta label="Porsi" value={`${recipe.servings}`} />
        <Meta label="Level" value={recipe.difficulty} />
      </View>

      {!user && (
        <Pressable style={styles.banner} onPress={() => router.navigate('/profile')}>
          <Text style={styles.bannerText}>
            Masuk untuk menyimpan centang dan progres memasak →
          </Text>
        </Pressable>
      )}

      <Text style={styles.heading}>Bahan</Text>
      {recipe.ingredients.map((ing, i) => {
        const checked = checkedIngredients.includes(i);
        return (
          <Pressable key={i} style={styles.ingRow} onPress={() => toggleIngredient(i)}>
            <Ionicons
              name={checked ? 'checkbox' : 'square-outline'}
              size={22}
              color={checked ? colors.primary : colors.muted}
            />
            <Text style={[styles.ingName, checked && styles.done]}>{ing.name}</Text>
            <Text style={[styles.ingQty, checked && styles.done]}>
              {ing.qty} {ing.unit ?? ''}
            </Text>
          </Pressable>
        );
      })}

      {checkedIngredients.length < recipe.ingredients.length && <NearbyStores />}

      <View style={styles.stepHeader}>
        <Text style={[styles.heading, { marginTop: 0, marginBottom: 0 }]}>Langkah</Text>
        <Text style={styles.progressText}>
          {doneCount}/{total}
        </Text>
      </View>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${pct}%` }]} />
      </View>

      {steps.map((step) => {
        const done = completedSteps.includes(step.order);
        return (
          <Pressable key={step.order} style={styles.stepRow} onPress={() => toggleStep(step.order)}>
            <Ionicons
              name={done ? 'checkmark-circle' : 'ellipse-outline'}
              size={28}
              color={done ? colors.primary : colors.muted}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.stepLabel}>Langkah {step.order}</Text>
              <Text style={[styles.stepText, done && styles.done]}>{step.text}</Text>
            </View>
          </Pressable>
        );
      })}

      {total > 0 && doneCount === total && (
        <View style={styles.finish}>
          <Text style={styles.finishText}>🎉 Selesai! Selamat menikmati.</Text>
        </View>
      )}

      {hasProgress && (
        <Pressable style={styles.resetBtn} onPress={reset}>
          <Text style={styles.resetText}>Reset progres</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.metaBox}>
      <Text style={styles.metaValue}>{value}</Text>
      <Text style={styles.metaLabel}>{label}</Text>
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.md, paddingBottom: spacing.xl * 2 },
    hero: {
      height: 160,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emoji: { fontSize: 72 },
    category: { marginTop: spacing.md, color: colors.primary, fontWeight: '600' },
    title: { fontSize: 24, fontWeight: '800', color: colors.text },
    desc: { marginTop: spacing.xs, color: colors.muted },
    metaRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
    metaBox: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      alignItems: 'center',
    },
    metaValue: { fontWeight: '700', color: colors.text, textTransform: 'capitalize' },
    metaLabel: { fontSize: 12, color: colors.muted },
    banner: {
      marginTop: spacing.md,
      padding: spacing.md,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    bannerText: { color: colors.primary, fontWeight: '500' },
    heading: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text,
      marginTop: spacing.lg,
      marginBottom: spacing.sm,
    },
    ingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 8 },
    ingName: { flex: 1, color: colors.text },
    ingQty: { color: colors.muted },
    done: { textDecorationLine: 'line-through', opacity: 0.5 },
    stepHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: spacing.lg,
      marginBottom: spacing.sm,
    },
    progressText: { color: colors.muted, fontWeight: '600' },
    barBg: {
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.border,
      overflow: 'hidden',
      marginBottom: spacing.sm,
    },
    barFill: { height: 8, backgroundColor: colors.primary },
    stepRow: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.sm },
    stepLabel: { fontSize: 12, color: colors.muted, fontWeight: '600' },
    stepText: { color: colors.text, lineHeight: 22 },
    finish: {
      marginTop: spacing.md,
      padding: spacing.md,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.primary,
      alignItems: 'center',
    },
    finishText: { color: colors.primary, fontWeight: '700' },
    resetBtn: { marginTop: spacing.lg, alignItems: 'center', padding: spacing.md },
    resetText: { color: colors.muted, textDecorationLine: 'underline' },
  });