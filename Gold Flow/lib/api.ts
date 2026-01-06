// API client for backend communication
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

export interface ApiError {
  error: string
}

// Get auth token from localStorage
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('auth_token')
}

// Set auth token in localStorage
export function setAuthToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token)
  }
}

// Remove auth token from localStorage
export function removeAuthToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token')
  }
}

// Get current user from token
export function getCurrentUser(): { id: string; email: string; name: string; role: string } | null {
  if (typeof window === 'undefined') return null
  const userStr = localStorage.getItem('auth_user')
  if (!userStr) return null
  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

// Set current user
export function setCurrentUser(user: { id: string; email: string; name: string; role: string }): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_user', JSON.stringify(user))
  }
}

// Clear auth data
export function clearAuth(): void {
  removeAuthToken()
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_user')
  }
}

// API request helper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken()
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
    ...options.headers,
  }

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error: ApiError = await response.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(error.error || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    const data = await apiRequest<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    )
    setAuthToken(data.token)
    setCurrentUser(data.user)
    return data
  },
  logout: () => {
    clearAuth()
  },
}

// Products API
export const productsApi = {
  getAll: (params?: { category?: string; search?: string }) => {
    const queryParams = new URLSearchParams()
    if (params?.category) queryParams.append('category', params.category)
    if (params?.search) queryParams.append('search', params.search)
    const query = queryParams.toString()
    return apiRequest<any[]>(`/products${query ? `?${query}` : ''}`)
  },
  getById: (id: string) => apiRequest<any>(`/products/${id}`),
  create: (product: any) => apiRequest<any>('/products', { method: 'POST', body: JSON.stringify(product) }),
  update: (id: string, product: any) => apiRequest<any>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(product) }),
  delete: (id: string) => apiRequest<{ message: string }>(`/products/${id}`, { method: 'DELETE' }),
}

// Orders API
export const ordersApi = {
  create: (order: any) => apiRequest<any>('/orders', { method: 'POST', body: JSON.stringify(order) }),
  getAll: (userId?: string) => {
    const query = userId ? `?userId=${userId}` : ''
    return apiRequest<any[]>(`/orders${query}`)
  },
  getById: (id: string) => apiRequest<any>(`/orders/${id}`),
  updateStatus: (id: string, status: string) => apiRequest<any>(`/orders/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }),
}

// Users API
export const usersApi = {
  createOrUpdate: (user: any) => apiRequest<any>('/users', { method: 'POST', body: JSON.stringify(user) }),
  getAll: () => apiRequest<any[]>('/users'),
}

// Admin API
export const adminApi = {
  getStats: () => apiRequest<any>('/admin/stats'),
  getAdmins: () => apiRequest<any[]>('/admin/admins'),
  createAdmin: (admin: { email: string; password: string; name: string }) =>
    apiRequest<any>('/admin/create-admin', { method: 'POST', body: JSON.stringify(admin) }),
  getAllProducts: () => apiRequest<any[]>('/admin/products'),
}

