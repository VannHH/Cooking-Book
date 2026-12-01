import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import RecipeCard from '@/components/RecipeCard';
import { RecipeListSkeleton } from '@/components/Skeleton';
import StateMessage from '@/components/StateMessage';
import { useAuth } from '@/hooks/useAuth';
import { useRecipes } from '@/hooks/useRecipes';
import { Palette, spacing, useStyles } from '@/theme';

type Props = {
  title: string;
  ids: string[];
  emptyEmoji: string;
  emptyTitle: string;
  emptyText: string;
};

export default function SavedList({ title, ids, emptyEmoji, emptyTitle, emptyText }: Props) {
  const styles = useStyles(createStyles);
  const { user, loading } = useAuth();
  const { data, isLoading } = useRecipes();

  const items = useMemo(() => (data ?? []).filter((r) => ids.includes(r.id)), [data, ids]);

  let content;
  if (loading || isLoading) {
    content = <RecipeListSkeleton count={3} />;
  } else if (!user) {
    content = (
      <StateMessage
        emoji="🔒"
        title="Masuk untuk melihat daftar ini"
        message="Daftar ini tersimpan di akunmu."
        actionLabel="Ke Profil"
        onAction={() => router.navigate('/profile')}
      />
    );
  } else {
    content = (
      <FlatList
        data={items}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        ListEmptyComponent={
          <StateMessage emoji={emptyEmoji} title={emptyTitle} message={emptyText} />
        }
      />
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>{title}</Text>
      {content}
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    title: { fontSize: 26, fontWeight: '800', color: colors.text, padding: spacing.md },
    list: { padding: spacing.md, paddingTop: 0 },
  });