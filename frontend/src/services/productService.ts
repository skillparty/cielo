import { api } from '@/lib/api'
import { Product, Category } from '@/types'

export interface ProductFilters {
  category_id?: string
  featured?: boolean
  min_price?: number
  max_price?: number
  search?: string
  sort?: 'name' | 'price_asc' | 'price_desc' | 'featured'
  page?: number
  per_page?: number
}

export interface ProductsResponse {
  data: Product[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export const productService = {
  // Get all products with filters
  async getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
    const response = await api.get('/products', { params: filters })
    return response.data
  },

  // Get featured products
  async getFeaturedProducts(): Promise<Product[]> {
    const response = await api.get('/products/featured')
    return response.data.data
  },

  // Get single product
  async getProduct(id: string): Promise<Product> {
    const response = await api.get(`/products/${id}`)
    return response.data.data
  },

  // Get products by category
  async getProductsByCategory(categoryId: string): Promise<ProductsResponse & { category: Category }> {
    const response = await api.get(`/products/category/${categoryId}`)
    return response.data
  },

  // Admin: Create product
  async createProduct(data: FormData | Partial<Product>): Promise<Product> {
    const response = await api.post('/products', data)
    return response.data.data
  },

  // Admin: Update product
  async updateProduct(id: string, data: FormData | Partial<Product>): Promise<Product> {
    if (data instanceof FormData) {
      data.append('_method', 'PUT')
      const response = await api.post(`/products/${id}`, data)
      return response.data.data
    }

    const response = await api.put(`/products/${id}`, data)
    return response.data.data
  },

  // Admin: Delete product
  async deleteProduct(id: string): Promise<void> {
    await api.delete(`/products/${id}`)
  }
}
