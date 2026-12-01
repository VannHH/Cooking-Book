import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import CategoryChips from '@/components/CategoryChips';
import IngredientFilter from '@/components/IngredientFilter';
import RecipeCard from '@/components/RecipeCard';
import { RecipeListSkeleton } from '@/components/Skeleton';
import StateMessage from '@/components/StateMessage';
import { useRecipes } from '@/hooks/useRecipes';
import { Palette, radius, spacing, useColors, useStyles } from '@/theme';

export default function HomeScreen() {
  const colors = useColors();
  const styles = useStyles(createStyles);

  const { data, isLoading, isError, error, refetch, isRefetching } = useRecipes();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [tags, setTags] = useState<string[]>([]);
  const [showIngredients, setShowIngredients] = useState(false);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const result = (data ?? [])
      .filter((r) => {
        const matchCategory = category === 'all' || r.category === category;
        const matchSearch = !q || r.title.toLowerCase().includes(q);
        return matchCategory && matchSearch;
      })
      .map((recipe) => ({
        recipe,
        matched: tags.filter((t) => recipe.ingredientKeywords.some((k) => k.includes(t))).length,
      }))
      .filter((row) => tags.length === 0 || row.matched > 0);

    if (tags.length > 0) result.sort((a, b) => b.matched - a.matched);
    return result;
  }, [data, search, category, tags]);

  const resetFilters = () => {
    setSearch('');
    setCategory('semua');
    setTags([]);
  };

  let content;
  if (isLoading) {
    content = <RecipeListSkeleton />;
  } else if (isError && !data) {
    content = (
      <StateMessage
        emoji="😕"
        title="Gagal memuat resep"
        message={(error as Error)?.message ?? 'Periksa koneksi internet kamu.'}
        actionLabel="Coba lagi"
        onAction={() => refetch()}
      />
    );
  } else if ((data ?? []).length === 0) {
    content = (
      <StateMessage emoji="🍽️" title="Belum ada resep" message="Resep akan muncul di sini." />
    );
  } else {
    content = (
      <>
        {isError && (
          <View style={styles.offline}>
            <Text style={styles.offlineText}>
              Tidak bisa terhubung. Menampilkan resep tersimpan.
            </Text>
          </View>
        )}
        <FlatList
          data={rows}
          keyExtractor={(row) => row.recipe.id}
          renderItem={({ item }) => (
            <RecipeCard
              recipe={item.recipe}
              matchLabel={
                tags.length > 0 ? `Cocok ${item.matched} dari ${tags.length} bahan` : undefined
              }
            />
          )}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
          keyboardShouldPersistTaps="handled"
          refreshing={isRefetching}
          onRefresh={refetch}
          ListEmptyComponent={
            <StateMessage
              emoji="🔍"
              title="Tidak ada resep yang cocok"
              message="Coba ubah kata kunci, kategori, atau bahan."
              actionLabel="Reset filter"
              onAction={resetFilters}
            />
          }
        />
      </>
    );
  }

  const filterActive = showIngredients || tags.length > 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Buku Resep</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.search}
            placeholder="Cari nama resep..."
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
          />
          <Pressable
            style={[styles.filterBtn, filterActive && styles.filterBtnOn]}
            onPress={() => setShowIngredients((v) => !v)}
          >
            <Ionicons name="nutrition" size={22} color={filterActive ? '#fff' : colors.primary} />
            {tags.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{tags.length}</Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>

      {showIngredients && <IngredientFilter tags={tags} onChange={setTags} />}
      <View>
        <CategoryChips value={category} onChange={setCategory} />
      </View>
      <View style={{ flex: 1, marginTop: spacing.md }}>{content}</View>
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    header: { padding: spacing.md, gap: spacing.md },
    title: { fontSize: 26, fontWeight: '800', color: colors.text },
    searchRow: { flexDirection: 'row', gap: spacing.sm },
    search: {
      flex: 1,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      padding: spacing.md,
      color: colors.text,
    },
    filterBtn: {
      width: 52,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    filterBtnOn: { backgroundColor: colors.primary },
    badge: {
      position: 'absolute',
      top: -6,
      right: -6,
      minWidth: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: colors.danger,
      alignItems: 'center',
      justifyContent: 'center',
    },
    badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
    list: { padding: spacing.md },
    offline: {
      marginHorizontal: spacing.md,
      padding: spacing.sm,
      borderRadius: radius.sm,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    offlineText: { color: colors.muted, fontSize: 13, textAlign: 'center' },
  });