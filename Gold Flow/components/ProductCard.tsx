'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useState } from 'react'
import { formatCurrency } from '@/lib/currency'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  category?: string
  stock?: number
}

export default function ProductCard({ id, name, price, image, category, stock = 0 }: ProductCardProps) {
  const { addToCart } = useCart()
  const [adding, setAdding] = useState(false)
  const isBase64 = image.startsWith('data:image/')
  const inStock = stock > 0

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!inStock) return

    setAdding(true)
    addToCart(
      {
        id,
        name,
        price,
        image,
        stock,
      },
      1
    )
    setAdding(false)
  }
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      <Link href={`/products/${id}`}>
        <div className="relative h-48 bg-gray-100">
          {isBase64 ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
            />
          )}
          {category && (
            <span className="absolute top-2 left-2 bg-primary-500 text-white text-xs px-2 py-1 rounded">
              {category}
            </span>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${id}`}>
          <h3 className="text-base font-semibold text-gray-900 mb-2 hover:text-primary-500 transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-primary-500 whitespace-nowrap">{formatCurrency(price)}</span>
          <button
            onClick={handleAddToCart}
            disabled={!inStock || adding}
            className="bg-primary-500 text-white px-3 py-2 rounded-lg hover:bg-primary-600 transition-colors flex items-center space-x-1 disabled:opacity-50 disabled:cursor-not-allowed text-sm whitespace-nowrap"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">{adding ? 'Adding...' : inStock ? 'Add to Cart' : 'Out of Stock'}</span>
            <span className="sm:hidden">{adding ? '...' : inStock ? 'Add' : 'Out'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

