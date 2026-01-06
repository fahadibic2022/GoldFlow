'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import { productsApi } from '@/lib/api'

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  stock?: number
}

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [slug])

  const fetchProducts = async () => {
    try {
      const data = await productsApi.getAll({ category: categoryName })
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{categoryName} Products</h1>
        <p className="text-gray-600">Browse our selection of {categoryName.toLowerCase()} products</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading products...</p>
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600">No products found in this category.</p>
        </div>
      )}
    </div>
  )
}

