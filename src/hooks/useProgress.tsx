import { useEffect, useState } from 'react';
import {
  arrayRemove,
  arrayUnion,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from '@/service/firebase';
import { useAuth } from '@/hooks/useAuth';
import { promptLogin } from '@/utils/promptLogin';

export function useProgress(recipeId?: string) {
  const { user } = useAuth();
  const uid = user?.uid;
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);

  useEffect(() => {
    if (!uid || !recipeId) {
      setCompletedSteps([]);
      setCheckedIngredients([]);
      return;
    }
    return onSnapshot(
      doc(db, 'users', uid, 'progress', recipeId),
      (snap) => {
        const d = snap.data();
        setCompletedSteps(d?.completedSteps ?? []);
        setCheckedIngredients(d?.checkedIngredients ?? []);
      },
      (err) => console.warn('Gagal membaca progres', err)
    );
  }, [uid, recipeId]);

  const toggle = (
    field: 'completedSteps' | 'checkedIngredients',
    value: number,
    list: number[]
  ) => {
    if (!uid || !recipeId) return promptLogin();
    const has = list.includes(value);
    setDoc(
      doc(db, 'users', uid, 'progress', recipeId),
      { [field]: has ? arrayRemove(value) : arrayUnion(value), updatedAt: serverTimestamp() },
      { merge: true }
    ).catch((e) => console.warn('Gagal menyimpan progres', e));
  };

  const reset = () => {
    if (!uid || !recipeId) return;
    setDoc(
      doc(db, 'users', uid, 'progress', recipeId),
      { completedSteps: [], checkedIngredients: [], updatedAt: serverTimestamp() },
      { merge: true }
    ).catch((e) => console.warn('Gagal reset progres', e));
  };

  return {
    completedSteps,
    checkedIngredients,
    toggleStep: (order: number) => toggle('completedSteps', order, completedSteps),
    toggleIngredient: (index: number) => toggle('checkedIngredients', index, checkedIngredients),
    reset,
  };
}