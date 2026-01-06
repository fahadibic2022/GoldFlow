import express, { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma'
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth'
import { generateOrderNumber } from '../lib/utils'

const router = express.Router()

// POST /api/orders - Create order (public, no login required)
router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      items,
      userEmail,
      userName,
      userPhone,
      userAddress,
      subtotal,
      tax,
      shipping,
      userId,
    } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order must have at least one item' })
    }

    // Check stock availability
    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      })

      if (!product) {
        return res.status(404).json({ error: `Product ${item.productId} not found` })
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for ${product.name}` })
      }
    }

    // Create order
    const orderNumber = generateOrderNumber()
    const total = subtotal + tax + shipping

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: userId || null,
        userEmail: userEmail || null,
        userName: userName || null,
        userPhone: userPhone || null,
        userAddress: userAddress || null,
        subtotal,
        tax,
        shipping,
        total,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    // Update product stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      })
    }

    res.status(201).json(order)
  } catch (error) {
    console.error('Error creating order:', error)
    res.status(500).json({ error: 'Failed to create order' })
  }
})

// GET /api/orders - Get orders (admin only or user's own orders)
router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId as string | undefined

    // Try to authenticate, but don't require it
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    let isAdmin = false
    let authenticatedUserId: string | undefined

    if (token && process.env.JWT_SECRET) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET) as {
          id: string
          role: string
        }
        isAdmin = decoded.role === 'admin'
        authenticatedUserId = decoded.id
      } catch (error) {
        // Token invalid, continue as unauthenticated
      }
    }

    // If admin, return all orders
    if (isAdmin) {
      const orders = await prisma.order.findMany({
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      })
      return res.json(orders)
    }

    // If user, return only their orders
    if (userId) {
      const orders = await prisma.order.findMany({
        where: { userId },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      })
      return res.json(orders)
    }

    return res.status(401).json({ error: 'Unauthorized' })
  } catch (error) {
    console.error('Error fetching orders:', error)
    res.status(500).json({ error: 'Failed to fetch orders' })
  }
})

// GET /api/orders/:id - Get single order
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }

    // Check if user has access (admin or order owner)
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (token && process.env.JWT_SECRET) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET) as {
          id: string
          role: string
        }
        if (decoded.role === 'admin' || order.userId === decoded.id) {
          return res.json(order)
        }
      } catch (error) {
        // Token invalid, continue
      }
    }

    // Allow access by order number for guest orders
    res.json(order)
  } catch (error) {
    console.error('Error fetching order:', error)
    res.status(500).json({ error: 'Failed to fetch order' })
  }
})

// PUT /api/orders/:id - Update order status (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    res.json(order)
  } catch (error) {
    console.error('Error updating order:', error)
    res.status(500).json({ error: 'Failed to update order' })
  }
})

export default router
