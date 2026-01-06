import express, { Request, Response } from 'express'
import { prisma } from '../lib/prisma'
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth'

const router = express.Router()

// POST /api/users - Register user (optional registration)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { email, name, phone, address } = req.body

    if (!email) {
      return res.status(400).json({ error: 'Email is required' })
    }

    // Check if user already exists
    let user = await prisma.user.findUnique({
      where: { email },
    })

    if (user) {
      // Update existing user
      user = await prisma.user.update({
        where: { email },
        data: {
          name,
          phone,
          address,
        },
      })
    } else {
      // Create new user
      user = await prisma.user.create({
        data: {
          email,
          name,
          phone,
          address,
        },
      })
    }

    res.status(201).json(user)
  } catch (error) {
    console.error('Error creating/updating user:', error)
    res.status(500).json({ error: 'Failed to create/update user' })
  }
})

// GET /api/users - Get all users (admin only)
router.get('/', authenticateToken, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        orders: {
          select: {
            id: true,
            total: true,
            createdAt: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json(users)
  } catch (error) {
    console.error('Error fetching users:', error)
    res.status(500).json({ error: 'Failed to fetch users' })
  }
})

export default router
