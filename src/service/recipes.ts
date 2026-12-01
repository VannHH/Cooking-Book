import {
  collection,
  doc,
  getDocFromServer,
  getDocsFromServer,
  orderBy,
  query,
} from 'firebase/firestore';
import { db } from '@/service/firebase';
import { Recipe } from '@/types/recipe';

const recipesRef = collection(db, 'recipes');

// Sengaja "FromServer": saat offline akan error (bukan hasil kosong),
// sehingga data tersimpan di cache tidak tertimpa daftar kosong.
export async function fetchRecipes(): Promise<Recipe[]> {
  await new Promise((r) => setTimeout(r, 3000));
  const snap = await getDocsFromServer(query(recipesRef, orderBy('title')));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Recipe, 'id'>) }));
}

export async function fetchRecipe(id: string): Promise<Recipe | null> {
  const snap = await getDocFromServer(doc(db, 'recipes', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as Omit<Recipe, 'id'>) };
}