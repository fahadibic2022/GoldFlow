import express, { Request, Response } from 'express'
import { prisma } from '../lib/prisma'
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth'
import { hashPassword } from '../lib/utils'

const router = express.Router()

// GET /api/admin/stats - Get admin dashboard stats
router.get('/stats', authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const [
      totalOrders,
      totalRevenue,
      totalProducts,
      lowStockProducts,
      recentOrders,
      totalCustomers,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({
        _sum: { total: true },
      }),
      prisma.product.count(),
      prisma.product.findMany({
        where: {
          stock: { lte: 10 },
          isActive: true,
        },
        take: 10,
      }),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      }),
      prisma.user.count(),
    ])

    const stats = {
      totalOrders,
      totalRevenue: totalRevenue._sum.total || 0,
      totalProducts,
      lowStockProducts: lowStockProducts.length,
      lowStockProductsList: lowStockProducts,
      recentOrders,
      totalCustomers,
    }

    res.json(stats)
  } catch (error) {
    console.error('Error fetching stats:', error)
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
})

// GET /api/admin/admins - Get all admins (admin only)
router.get('/admins', authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const admins = await prisma.admin.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json(admins)
  } catch (error) {
    console.error('Error fetching admins:', error)
    res.status(500).json({ error: 'Failed to fetch admins' })
  }
})

// POST /api/admin/create-admin - Create new admin (admin only)
router.post('/create-admin', authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { email, password, name } = req.body

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Check if admin already exists
    const existingAdmin = await prisma.admin.findUnique({
      where: { email },
    })

    if (existingAdmin) {
      return res.status(400).json({ error: 'Admin with this email already exists' })
    }

    const hashedPassword = await hashPassword(password)

    const admin = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        name,
        createdBy: req.user!.id,
      },
    })

    // Don't return password
    const { password: _, ...adminWithoutPassword } = admin

    res.status(201).json(adminWithoutPassword)
  } catch (error) {
    console.error('Error creating admin:', error)
    res.status(500).json({ error: 'Failed to create admin' })
  }
})

// GET /api/admin/products - Get all products including inactive (admin only)
router.get('/products', authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    })

    res.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    res.status(500).json({ error: 'Failed to fetch products' })
  }
})

export default router
