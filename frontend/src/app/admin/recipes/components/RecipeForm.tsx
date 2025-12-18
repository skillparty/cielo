'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Save, 
  Loader2, 
  Upload, 
  X, 
  Plus, 
  Trash2,
  Search,
  GripVertical
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { recipeService } from '@/services/recipeService';
import { productService } from '@/services/productService';
import { Recipe, Product, Category } from '@/types';
import { api } from '@/lib/api';

interface RecipeProduct {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  is_optional: boolean;
  image_url?: string;
}

interface RecipeFormProps {
  recipe?: Recipe;
}

export default function RecipeForm({ recipe }: RecipeFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [availableProducts, setAvailableProducts] = useState<Product[]>([]);
  const [productSearchTerm, setProductSearchTerm] = useState('');
  const [showProductSelector, setShowProductSelector] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: recipe?.title || '',
    subtitle: recipe?.subtitle || '',
    summary: recipe?.summary || '',
    instructions: recipe?.instructions || '',
    category_id: recipe?.category_id || '',
    prep_time_minutes: recipe?.prep_time_minutes || 0,
    cook_time_minutes: recipe?.cook_time_minutes || 0,
    difficulty_level: recipe?.difficulty_level || 1,
    servings: recipe?.servings || 4,
    video_url: recipe?.video_url || '',
    is_published: recipe?.is_published || false,
  });

  const [selectedProducts, setSelectedProducts] = useState<RecipeProduct[]>([]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    loadCategories();
    loadProducts();
    
    // Load existing products if editing
    if (recipe?.products) {
      const existingProducts: RecipeProduct[] = recipe.products.map((p: any) => ({
        id: p.id,
        name: p.name,
        quantity: p.pivot?.quantity || 1,
        unit: p.pivot?.unit || 'unidad',
        is_optional: p.pivot?.is_optional || false,
        image_url: p.media?.[0]?.original_url,
      }));
      setSelectedProducts(existingProducts);
    }

    // Set image preview if editing
    if (recipe?.media?.[0]?.original_url) {
      setImagePreview(recipe.media[0].original_url);
    }
  }, [recipe]);

  const loadCategories = async () => {
    try {
      const response = await api.get('/categories');
      setCategories(response.data.data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadProducts = async () => {
    try {
      const response = await productService.getProducts({ per_page: 200 });
      setAvailableProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const addProduct = (product: Product) => {
    if (selectedProducts.find(p => p.id === product.id)) {
      return; // Already added
    }
    
    setSelectedProducts(prev => [...prev, {
      id: product.id,
      name: product.name,
      quantity: 1,
      unit: product.unit_type || 'unidad',
      is_optional: false,
      image_url: product.media?.[0]?.original_url,
    }]);
    setShowProductSelector(false);
    setProductSearchTerm('');
  };

  const removeProduct = (productId: string) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== productId));
  };

  const updateProduct = (productId: string, field: keyof RecipeProduct, value: any) => {
    setSelectedProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, [field]: value } : p
    ));
  };

  const filteredAvailableProducts = availableProducts.filter(product => 
    product.name.toLowerCase().includes(productSearchTerm.toLowerCase()) &&
    !selectedProducts.find(sp => sp.id === product.id)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      
      // Add basic fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          formDataToSend.append(key, String(value));
        }
      });

      // Add image
      if (imageFile) {
        formDataToSend.append('image', imageFile);
      }

      // Add products
      selectedProducts.forEach((product, index) => {
        formDataToSend.append(`products[${index}][id]`, product.id);
        formDataToSend.append(`products[${index}][quantity]`, String(product.quantity));
        formDataToSend.append(`products[${index}][unit]`, product.unit);
        formDataToSend.append(`products[${index}][is_optional]`, product.is_optional ? '1' : '0');
      });

      if (recipe) {
        await recipeService.updateRecipe(recipe.id, formDataToSend);
      } else {
        await recipeService.createRecipe(formDataToSend);
      }

      router.push('/admin/recipes');
    } catch (error: any) {
      console.error('Error saving recipe:', error);
      alert(error.response?.data?.message || 'Error al guardar la receta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <Link
          href="/admin/recipes"
          className="inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver a Recetas
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center px-4 py-2 bg-[#8B2635] text-white rounded-lg hover:bg-[#7A222F] transition-colors disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          ) : (
            <Save className="w-5 h-5 mr-2" />
          )}
          {recipe ? 'Actualizar' : 'Crear'} Receta
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Información Básica</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635] focus:border-transparent"
                  placeholder="Ej: Asado de Res a la Parrilla"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subtítulo
                </label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635] focus:border-transparent"
                  placeholder="Ej: Receta tradicional boliviana"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resumen
                </label>
                <textarea
                  name="summary"
                  value={formData.summary}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635] focus:border-transparent"
                  placeholder="Breve descripción de la receta..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Instrucciones
                </label>
                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635] focus:border-transparent"
                  placeholder="Paso 1: ...&#10;Paso 2: ...&#10;..."
                />
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Productos Ingredientes ({selectedProducts.length})
              </h2>
              <button
                type="button"
                onClick={() => setShowProductSelector(true)}
                className="inline-flex items-center px-3 py-1.5 text-sm bg-[#D4A574] text-white rounded-lg hover:bg-[#C49666] transition-colors"
              >
                <Plus className="w-4 h-4 mr-1" />
                Agregar Producto
              </button>
            </div>

            {/* Product Selector Modal */}
            {showProductSelector && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[80vh] flex flex-col">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-semibold">Seleccionar Producto</h3>
                      <button
                        type="button"
                        onClick={() => {
                          setShowProductSelector(false);
                          setProductSearchTerm('');
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        value={productSearchTerm}
                        onChange={(e) => setProductSearchTerm(e.target.value)}
                        placeholder="Buscar producto..."
                        className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635]"
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-2">
                    {filteredAvailableProducts.length === 0 ? (
                      <p className="text-center text-gray-500 py-8">
                        No se encontraron productos
                      </p>
                    ) : (
                      <div className="space-y-1">
                        {filteredAvailableProducts.map(product => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => addProduct(product)}
                            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 text-left"
                          >
                            <div className="w-10 h-10 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                              {product.media?.[0]?.original_url && (
                                <Image
                                  src={product.media[0].original_url}
                                  alt={product.name}
                                  width={40}
                                  height={40}
                                  className="w-full h-full object-cover"
                                />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-900 truncate">{product.name}</p>
                              <p className="text-sm text-gray-500">
                                {product.category?.name} • Bs {product.base_price}/{product.unit_type}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Selected Products List */}
            {selectedProducts.length === 0 ? (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                <p>No hay productos agregados</p>
                <p className="text-sm">Agrega productos para mostrar los ingredientes de esta receta</p>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="text-gray-400">
                      <GripVertical className="w-5 h-5" />
                    </div>
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                      {product.image_url && (
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="number"
                          value={product.quantity}
                          onChange={(e) => updateProduct(product.id, 'quantity', parseFloat(e.target.value) || 0)}
                          step="0.1"
                          min="0"
                          className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8B2635]"
                        />
                        <select
                          value={product.unit}
                          onChange={(e) => updateProduct(product.id, 'unit', e.target.value)}
                          className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8B2635]"
                        >
                          <option value="unidad">unidad</option>
                          <option value="kg">kg</option>
                          <option value="g">g</option>
                          <option value="lb">lb</option>
                          <option value="paquete">paquete</option>
                        </select>
                        <label className="flex items-center gap-1 text-sm text-gray-600">
                          <input
                            type="checkbox"
                            checked={product.is_optional}
                            onChange={(e) => updateProduct(product.id, 'is_optional', e.target.checked)}
                            className="rounded border-gray-300 text-[#8B2635] focus:ring-[#8B2635]"
                          />
                          Opcional
                        </label>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeProduct(product.id)}
                      className="p-1 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Image */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Imagen</h2>
            
            {imagePreview ? (
              <div className="relative">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#8B2635] transition-colors">
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Subir imagen</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Detalles</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría
                </label>
                <select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635]"
                >
                  <option value="">Sin categoría</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Prep (min)
                  </label>
                  <input
                    type="number"
                    name="prep_time_minutes"
                    value={formData.prep_time_minutes}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cocción (min)
                  </label>
                  <input
                    type="number"
                    name="cook_time_minutes"
                    value={formData.cook_time_minutes}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Dificultad
                </label>
                <select
                  name="difficulty_level"
                  value={formData.difficulty_level}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635]"
                >
                  <option value="1">Fácil</option>
                  <option value="2">Media</option>
                  <option value="3">Difícil</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Porciones
                </label>
                <input
                  type="number"
                  name="servings"
                  value={formData.servings}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL de Video (YouTube)
                </label>
                <input
                  type="url"
                  name="video_url"
                  value={formData.video_url}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B2635]"
                  placeholder="https://youtube.com/..."
                />
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Estado</h2>
            
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="is_published"
                checked={formData.is_published}
                onChange={handleInputChange}
                className="w-5 h-5 rounded border-gray-300 text-[#8B2635] focus:ring-[#8B2635]"
              />
              <div>
                <p className="font-medium text-gray-900">Publicada</p>
                <p className="text-sm text-gray-500">La receta será visible en el sitio</p>
              </div>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
