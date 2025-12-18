'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import RecipeForm from '../components/RecipeForm';
import { recipeService } from '@/services/recipeService';
import { Recipe } from '@/types';

export default function EditRecipePage() {
  const params = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecipe();
  }, [params.id]);

  const loadRecipe = async () => {
    try {
      setLoading(true);
      const data = await recipeService.getRecipe(params.id as string);
      setRecipe(data);
    } catch (error) {
      console.error('Error loading recipe:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[#8B2635]" />
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Receta no encontrada</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Editar Receta</h1>
      <RecipeForm recipe={recipe} />
    </div>
  );
}
