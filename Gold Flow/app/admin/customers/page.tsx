'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { usersApi } from '@/lib/api'
import { formatCurrency } from '@/lib/currency'

interface Customer {
  id: string
  email: string | null
  name: string | null
  phone: string | null
  address: string | null
  createdAt: string
  orders: Array<{
    id: string
    total: number
    createdAt: string
  }>
}

export default function AdminCustomersPage() {
  const { user, loading: authLoading, isAdmin } = useAuth()
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      router.push('/admin/login')
    }
  }, [authLoading, user, isAdmin, router])

  useEffect(() => {
    if (isAdmin) {
      fetchCustomers()
    }
  }, [isAdmin])

  const fetchCustomers = async () => {
    try {
      const data = await usersApi.getAll()
      setCustomers(data)
    } catch (error) {
      console.error('Error fetching customers:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>
  }

  if (!user || !isAdmin) {
    return null
  }

  const totalSpent = (orders: Customer['orders']) => {
    return orders.reduce((sum, order) => sum + order.total, 0)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-dark-700">Customers Management</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-8 flex space-x-4">
          <Link href="/admin/dashboard" className="px-4 py-2 text-dark-700 hover:bg-primary-50 rounded-lg">Dashboard</Link>
          <Link href="/admin/products" className="px-4 py-2 text-dark-700 hover:bg-primary-50 rounded-lg">Products</Link>
          <Link href="/admin/orders" className="px-4 py-2 text-dark-700 hover:bg-primary-50 rounded-lg">Orders</Link>
          <Link href="/admin/customers" className="px-4 py-2 bg-primary-500 text-white rounded-lg">Customers</Link>
          <Link href="/admin/admins" className="px-4 py-2 text-dark-700 hover:bg-primary-50 rounded-lg">Admins</Link>
        </nav>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Spent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Joined</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-dark-700">{customer.name || 'Guest User'}</p>
                      {customer.email && (
                        <p className="text-sm text-gray-500">{customer.email}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-600 space-y-1">
                      {customer.phone && (
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3" />
                          <span>{customer.phone}</span>
                        </div>
                      )}
                      {customer.address && (
                        <div className="flex items-start space-x-1">
                          <MapPin className="h-3 w-3 mt-0.5" />
                          <span className="text-xs">{customer.address}</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {customer.orders.length}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-dark-700">
                    {formatCurrency(totalSpent(customer.orders))}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(customer.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

