import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './auth'

export async function requireAuth(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  const token = authHeader?.replace('Bearer ', '')

  if (!token) {
    return null
  }

  return verifyToken(token)
}

export async function requireAdmin(request: NextRequest) {
  const user = await requireAuth(request)

  if (!user || user.role !== 'admin') {
    return null
  }

  return user
}

export function withAuth(handler: Function) {
  return async (request: NextRequest) => {
    try {
      const user = await requireAuth(request)

      if (!user) {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        )
      }

      return handler(request, user)
    } catch (error) {
      console.error('Auth middleware error:', error)
      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      )
    }
  }
}
