import SavedList from '@/components/SavedList';
import { useUserData } from '@/hooks/useUserData';

export default function BookmarksScreen() {
  const { bookmarks } = useUserData();
  return (
    <SavedList
      title="Simpan"
      ids={bookmarks}
      emptyEmoji="🔖"
      emptyTitle="Belum ada resep tersimpan"
      emptyText="Ketuk ikon penanda pada resep yang ingin kamu coba nanti."
    />
  );
}