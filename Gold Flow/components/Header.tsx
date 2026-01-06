'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, Menu, X, Search, User, ChevronDown } from 'lucide-react'
import { useCart } from '@/lib/cart-context'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { getTotalItems } = useCart()
  const cartCount = getTotalItems()

  const categories = [
    'Ventilation',
    'Ductwork',
    'Parts',
    'Tools',
  ]

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-14 h-14 transition-transform group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Gold Flow Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-2xl font-bold text-dark-700 tracking-tight">Gold Flow</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link 
              href="/" 
              className="px-4 py-2 text-dark-700 hover:text-primary-500 font-medium rounded-lg hover:bg-primary-50 transition-all duration-200 relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            <div className="relative group">
              <button className="px-4 py-2 text-dark-700 hover:text-primary-500 font-medium rounded-lg hover:bg-primary-50 transition-all duration-200 flex items-center space-x-1">
                <span>Categories</span>
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180 duration-200" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                <div className="py-2">
                  {categories.map((cat, index) => (
                    <Link
                      key={cat}
                      href={`/category/${cat.toLowerCase()}`}
                      className="block px-4 py-2.5 text-dark-700 hover:bg-primary-50 hover:text-primary-500 transition-colors duration-150 mx-1 rounded-lg"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link 
              href="/products" 
              className="px-4 py-2 text-dark-700 hover:text-primary-500 font-medium rounded-lg hover:bg-primary-50 transition-all duration-200 relative group"
            >
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            <Link 
              href="/about" 
              className="px-4 py-2 text-dark-700 hover:text-primary-500 font-medium rounded-lg hover:bg-primary-50 transition-all duration-200 relative group"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            <Link 
              href="/contact" 
              className="px-4 py-2 text-dark-700 hover:text-primary-500 font-medium rounded-lg hover:bg-primary-50 transition-all duration-200 relative group"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-200 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex items-center flex-1 max-w-lg mx-8">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 group-focus-within:text-primary-500 transition-colors" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 focus:bg-white transition-all duration-200 text-sm"
              />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-2">
            <button className="p-2.5 text-dark-700 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-all duration-200 relative group">
              <User className="h-5 w-5" />
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary-500 transition-all duration-200 group-hover:w-3/4"></span>
            </button>
            <Link 
              href="/cart" 
              className="relative p-2.5 text-dark-700 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-all duration-200 group"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center shadow-lg animate-pulse">
                  {cartCount}
                </span>
              )}
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary-500 transition-all duration-200 group-hover:w-3/4"></span>
            </Link>
            <button
              className="lg:hidden p-2.5 text-dark-700 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4 animate-in slide-in-from-top-2 duration-200">
            <div className="space-y-1">
              <Link
                href="/"
                className="block px-4 py-3 text-dark-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <div className="px-4 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">Categories</div>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/category/${cat.toLowerCase()}`}
                  className="block px-6 py-2.5 text-dark-600 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {cat}
                </Link>
              ))}
              <Link
                href="/products"
                className="block px-4 py-3 text-dark-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/about"
                className="block px-4 py-3 text-dark-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block px-4 py-3 text-dark-700 hover:bg-primary-50 hover:text-primary-500 rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
            {/* Mobile Search */}
            <div className="mt-4 px-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 focus:bg-white transition-all text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

