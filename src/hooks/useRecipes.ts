import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchRecipe, fetchRecipes } from '@/service/recipes';
import { Recipe } from '@/types/recipe';

export function useRecipes() {
  return useQuery({ queryKey: ['recipes'], queryFn: fetchRecipes });
}

// Detail diambil dari cache daftar lebih dulu: instan dan jalan saat offline
export function useRecipe(id?: string) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ['recipe', id],
    queryFn: () => fetchRecipe(id as string),
    enabled: !!id,
    initialData: () =>
      queryClient.getQueryData<Recipe[]>(['recipes'])?.find((r) => r.id === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(['recipes'])?.dataUpdatedAt,
  });
}