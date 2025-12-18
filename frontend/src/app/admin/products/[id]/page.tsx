'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { productService } from '@/services/productService';
import { Product } from '@/types';
import ProductForm from '@/components/admin/ProductForm';
import { Loader2 } from 'lucide-react';

export default function EditProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      loadProduct(params.id as string);
    }
  }, [params.id]);

  const loadProduct = async (id: string) => {
    try {
      const data = await productService.getProduct(id);
      setProduct(data);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#8B2635]" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12 text-gray-500">
        Producto no encontrado
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Editar Producto</h1>
      <ProductForm product={product} isEditing />
    </div>
  );
}
