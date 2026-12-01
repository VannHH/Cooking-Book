export type Ingredient = {
  name: string;
  qty: number | string;
  unit?: string;
};

export type Step = {
  order: number;
  text: string;
};

export type Recipe = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  category: string;
  cookTime: number; // menit
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  ingredients: Ingredient[];
  ingredientKeywords: string[]; // nama bahan huruf kecil, untuk filter di Fase 3
  steps: Step[];
};

// Data seed tidak perlu mengisi ingredientKeywords, dibuat otomatis saat seed
export type SeedRecipe = Omit<Recipe, 'ingredientKeywords'>;