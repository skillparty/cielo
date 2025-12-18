'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Layout from '@/components/layout/Layout'
import { useProducts } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import { useCart } from '@/hooks/useCart'
import { 
  Filter, 
  Grid, 
  List, 
  Star, 
  ShoppingCart, 
  Heart, 
  Search, 
  X, 
  SlidersHorizontal,
  Loader2
} from 'lucide-react'

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500])
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  
  const { products, loading: productsLoading } = useProducts({
    category_id: selectedCategory !== 'all' ? selectedCategory : undefined,
    search: searchTerm,
    min_price: priceRange[0],
    max_price: priceRange[1],
    sort: sortBy as any,
    per_page: 12 // Server side pagination
  })

  const { categories, loading: categoriesLoading } = useCategories()
  const { addToCart } = useCart()
  const [addingId, setAddingId] = useState<string | null>(null)

  const handleAddToCart = async (e: React.MouseEvent, productId: string) => {
    e.preventDefault()
    e.stopPropagation()
    setAddingId(productId)
    await addToCart(productId, 1)
    setAddingId(null)
  }
  
  const loading = productsLoading || categoriesLoading

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#8B2635] to-[#7A222F] py-12 sm:py-16 w-full">
        <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-3 sm:mb-4 leading-tight">
            Nuestra Tienda
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-primary-100 max-w-2xl text-white/90">
            Explora nuestra selección premium de carnes frescas, fiambres y productos especiales
          </p>
        </div>
      </section>

      {/* Search and Controls Bar */}
      <div className="bg-white border-b border-neutral-200 sticky top-20 z-40 w-full">
        <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-[#8B2635] focus:ring-1 focus:ring-[#8B2635]"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 sm:px-4 py-2 text-sm sm:text-base border border-neutral-300 rounded-lg focus:outline-none focus:border-[#8B2635] focus:ring-1 focus:ring-[#8B2635]"
            >
              <option value="featured">Destacados</option>
              <option value="name">Nombre A-Z</option>
              <option value="price_asc">Precio: Menor a Mayor</option>
              <option value="price_desc">Precio: Mayor a Menor</option>
            </select>

            {/* View Mode */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-[#8B2635] text-white' 
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-[#8B2635] text-white' 
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Filters Toggle */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 px-3 sm:px-4 py-2 bg-[#8B2635] text-white rounded-lg hover:bg-[#7A222F] transition-colors text-sm sm:text-base"
            >
              <SlidersHorizontal className="h-4 w-4 sm:h-5 sm:w-5" />
              Filtros
            </button>
          </div>
        </div>
      </div>

      <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 py-6 sm:py-8">
        <div className="flex gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <aside className={`${
            mobileFiltersOpen ? 'fixed inset-0 z-50 bg-white' : 'hidden'
          } lg:block lg:relative lg:w-56 xl:w-64 flex-shrink-0`}>
            <div className="lg:sticky lg:top-32 space-y-6">
              {/* Mobile Filter Header */}
              {mobileFiltersOpen && (
                <div className="flex items-center justify-between p-4 border-b lg:hidden">
                  <h2 className="text-lg font-semibold">Filtros</h2>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-2 hover:bg-neutral-100 rounded-lg"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              )}

              <div className="p-4 lg:p-0 space-y-6">
                {/* Categories */}
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
                    <Filter className="h-5 w-5 mr-2" />
                    Categorías
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center cursor-pointer hover:text-[#8B2635] transition-colors">
                      <input
                        type="radio"
                        name="category"
                        value="all"
                        checked={selectedCategory === 'all'}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="mr-3 text-[#8B2635] focus:ring-[#8B2635]"
                      />
                      <span className={selectedCategory === 'all' ? 'font-semibold text-[#8B2635]' : ''}>
                        Todos los productos
                      </span>
                    </label>
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center cursor-pointer hover:text-[#8B2635] transition-colors">
                        <input
                          type="radio"
                          name="category"
                          value={category.id.toString()}
                          checked={selectedCategory === category.id.toString()}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="mr-3 text-[#8B2635] focus:ring-[#8B2635]"
                        />
                        <span className={selectedCategory === category.id.toString() ? 'font-semibold text-[#8B2635]' : ''}>
                          {category.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                    Rango de Precio
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <input
                        type="number"
                        min="0"
                        max="500"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-[#8B2635]"
                        placeholder="Min"
                      />
                      <span className="text-neutral-500">-</span>
                      <input
                        type="number"
                        min="0"
                        max="500"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:border-[#8B2635]"
                        placeholder="Max"
                      />
                    </div>
                    <div className="text-sm text-neutral-600">
                      Bs. {priceRange[0]} - Bs. {priceRange[1]}
                    </div>
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => {
                    setSelectedCategory('all')
                    setPriceRange([0, 500])
                    setSearchTerm('')
                    setSortBy('featured')
                  }}
                  className="w-full py-2 px-4 bg-neutral-100 text-neutral-700 rounded-lg hover:bg-neutral-200 transition-colors"
                >
                  Limpiar Filtros
                </button>
              </div>
            </div>
          </aside>

          {/* Products Grid/List */}
          <div className="flex-1">
            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-neutral-600">
                Mostrando <span className="font-semibold text-neutral-900">{products.length}</span> productos
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-neutral-100 rounded-xl h-96 animate-pulse"></div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-xl text-neutral-600 mb-4">No se encontraron productos</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all')
                    setPriceRange([0, 500])
                    setSearchTerm('')
                  }}
                  className="px-6 py-2 bg-[#8B2635] text-white rounded-lg hover:bg-[#7A222F] transition-colors"
                >
                  Ver todos los productos
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {products.map((product) => (
                  <div key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden">
                    {/* Product Image */}
                    <div className="relative h-64 bg-gray-100 rounded-t-xl overflow-hidden">
                      {product.is_featured && (
                        <div className="absolute top-4 left-4 bg-[#D4A574] text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                          Destacado
                        </div>
                      )}
                      
                      {product.media?.[0] ? (
                        <Image
                          src={product.media[0].original_url}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                         <div className="w-full h-full flex items-center justify-center text-gray-400">
                          No image
                        </div>
                      )}

                      {/* Quick Actions */}
                      <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                          <Heart className="h-5 w-5 text-neutral-600 hover:text-[#8B2635]" />
                        </button>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-4 sm:p-6">
                      <div className="mb-2">
                        <p className="text-xs sm:text-sm text-neutral-500">{product.category?.name}</p>
                      </div>
                      <Link href={`/shop/${product.id}`}>
                        <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mb-2 group-hover:text-[#8B2635] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-neutral-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      
                      {/* Rating */}
                      <div className="flex items-center mb-4">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < 4 ? 'text-[#D4A574] fill-current' : 'text-neutral-300'}`} />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-neutral-500">(4.5)</span>
                      </div>

                      {/* Price and Action */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg sm:text-xl md:text-2xl font-bold text-[#8B2635]">
                            Bs. {product.promo_price || product.base_price}
                          </span>
                          {product.unit_type && (
                            <span className="text-xs sm:text-sm text-neutral-500 ml-1">/{product.unit_type}</span>
                          )}
                        </div>
                        <button
                          onClick={(e) => handleAddToCart(e, product.id)}
                          disabled={addingId === product.id}
                          className="p-2 bg-[#8B2635] text-white rounded-lg hover:bg-[#7A222F] transition-colors disabled:opacity-70"
                        >
                          {addingId === product.id ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                          ) : (
                            <ShoppingCart className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 flex gap-6">
                    {/* Product Image */}
                    <div className="relative w-48 h-48 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                        {product.media?.[0] ? (
                        <Image
                          src={product.media[0].original_url}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                         <div className="w-full h-full flex items-center justify-center text-gray-400">
                          No image
                        </div>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="flex-1">
                      <div className="mb-2">
                        <p className="text-sm text-neutral-500">{product.category?.name}</p>
                      </div>
                      <h3 className="text-2xl font-semibold text-neutral-900 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-neutral-600 mb-4">
                        {product.description}
                      </p>
                      
                      {/* Price and Actions */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-3xl font-bold text-[#8B2635]">
                             Bs. {product.promo_price || product.base_price}
                          </span>
                          {product.unit_type && (
                            <span className="text-sm text-neutral-500 ml-1">/{product.unit_type}</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 bg-neutral-100 text-neutral-600 rounded-lg hover:bg-neutral-200 transition-colors">
                            <Heart className="h-5 w-5" />
                          </button>
                          <button 
                            onClick={(e) => handleAddToCart(e, product.id)}
                            disabled={addingId === product.id}
                            className="px-6 py-2 bg-[#8B2635] text-white rounded-lg hover:bg-[#7A222F] transition-colors flex items-center gap-2 disabled:opacity-70"
                          >
                            {addingId === product.id ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                <ShoppingCart className="h-5 w-5" />
                            )}
                            Agregar al Carrito
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
