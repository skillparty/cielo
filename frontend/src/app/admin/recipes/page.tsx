'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Search, Loader2, Clock, Users, ChefHat } from 'lucide-react';
import { recipeService } from '@/services/recipeService';
import { Recipe } from '@/types';
import Link from 'next/link';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadRecipes();
  }, []);

  const loadRecipes = async () => {
    try {
      setLoading(true);
      const response = await recipeService.getAdminRecipes({ per_page: 100 });
      setRecipes(response.data);
    } catch (error) {
      console.error('Error loading recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta receta?')) return;

    try {
      await recipeService.deleteRecipe(id);
      setRecipes(recipes.filter(r => r.id !== id));
    } catch (error) {
      console.error('Error deleting recipe:', error);
      alert('Error al eliminar la receta');
    }
  };

  const filteredRecipes = recipes.filter(recipe => 
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recipe.summary?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getDifficultyLabel = (level: number) => {
    switch (level) {
      case 1: return { text: 'Fácil', color: 'bg-green-100 text-green-800' };
      case 2: return { text: 'Media', color: 'bg-yellow-100 text-yellow-800' };
      case 3: return { text: 'Difícil', color: 'bg-red-100 text-red-800' };
      default: return { text: 'Desconocida', color: 'bg-gray-100 text-gray-800' };
    }
  };

  const getTotalTime = (recipe: Recipe) => {
    return (recipe.prep_time_minutes || 0) + (recipe.cook_time_minutes || 0);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Recetas</h1>
        <Link
          href="/admin/recipes/new"
          className="inline-flex items-center px-4 py-2 bg-[#8B2635] text-white rounded-lg hover:bg-[#7A222F] transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nueva Receta
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar recetas por título..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635] focus:border-transparent"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center p-8">
            <Loader2 className="w-8 h-8 animate-spin text-[#8B2635]" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-medium">
                <tr>
                  <th className="px-6 py-3">Receta</th>
                  <th className="px-6 py-3">Tiempo</th>
                  <th className="px-6 py-3">Dificultad</th>
                  <th className="px-6 py-3">Porciones</th>
                  <th className="px-6 py-3">Productos</th>
                  <th className="px-6 py-3">Estado</th>
                  <th className="px-6 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRecipes.map((recipe) => {
                  const difficulty = getDifficultyLabel(recipe.difficulty_level);
                  return (
                    <tr key={recipe.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{recipe.title}</div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {recipe.summary || 'Sin descripción'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="w-4 h-4 mr-1" />
                          {getTotalTime(recipe)} min
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${difficulty.color}`}>
                          {difficulty.text}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Users className="w-4 h-4 mr-1" />
                          {recipe.servings || '-'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <ChefHat className="w-4 h-4 mr-1" />
                          {recipe.products?.length || 0}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                          recipe.is_published 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {recipe.is_published ? 'Publicada' : 'Borrador'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/admin/recipes/${recipe.id}`}
                            className="p-1 text-gray-500 hover:text-[#8B2635] transition-colors"
                          >
                            <Pencil className="w-5 h-5" />
                          </Link>
                          <button
                            onClick={() => handleDelete(recipe.id)}
                            className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            
            {filteredRecipes.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                No se encontraron recetas
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
