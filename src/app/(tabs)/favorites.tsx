import SavedList from '@/components/SavedList';
import { useUserData } from '@/hooks/useUserData';

export default function FavoritesScreen() {
  const { favorites } = useUserData();
  return (
    <SavedList
      title="Favorit"
      ids={favorites}
      emptyEmoji="❤️"
      emptyTitle="Belum ada favorit"
      emptyText="Ketuk ikon hati pada resep untuk menambahkannya ke sini."
    />
  );
}