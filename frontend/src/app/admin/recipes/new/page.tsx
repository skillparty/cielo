'use client';

import RecipeForm from '../components/RecipeForm';

export default function NewRecipePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Nueva Receta</h1>
      <RecipeForm />
    </div>
  );
}
