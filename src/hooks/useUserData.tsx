import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import { arrayRemove, arrayUnion, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '@/service/firebase';
import { useAuth } from '@/hooks/useAuth';
import { promptLogin } from '@/utils/promptLogin';

type UserData = {
  favorites: string[];
  bookmarks: string[];
  isFavorite: (id: string) => boolean;
  isBookmarked: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  toggleBookmark: (id: string) => void;
};

const UserDataContext = createContext<UserData>({
  favorites: [],
  bookmarks: [],
  isFavorite: () => false,
  isBookmarked: () => false,
  toggleFavorite: () => {},
  toggleBookmark: () => {},
});

export function UserDataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const uid = user?.uid;
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    if (!uid) {
      setFavorites([]);
      setBookmarks([]);
      return;
    }
    return onSnapshot(
      doc(db, 'users', uid),
      (snap) => {
        const d = snap.data();
        setFavorites(d?.favorites ?? []);
        setBookmarks(d?.bookmarks ?? []);
      },
      (err) => console.warn('Gagal membaca data user', err)
    );
  }, [uid]);

  const toggle = useCallback(
    (field: 'favorites' | 'bookmarks', id: string, current: string[]) => {
      if (!uid) return promptLogin();
      const has = current.includes(id);
      setDoc(
        doc(db, 'users', uid),
        { [field]: has ? arrayRemove(id) : arrayUnion(id) },
        { merge: true }
      ).catch((e) => console.warn('Gagal menyimpan', e));
    },
    [uid]
  );

  const value = useMemo<UserData>(
    () => ({
      favorites,
      bookmarks,
      isFavorite: (id) => favorites.includes(id),
      isBookmarked: (id) => bookmarks.includes(id),
      toggleFavorite: (id) => toggle('favorites', id, favorites),
      toggleBookmark: (id) => toggle('bookmarks', id, bookmarks),
    }),
    [favorites, bookmarks, toggle]
  );

  return <UserDataContext.Provider value={value}>{children}</UserDataContext.Provider>;
}

export const useUserData = () => useContext(UserDataContext);