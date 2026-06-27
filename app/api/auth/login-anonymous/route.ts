import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { createToken, setAuthCookie } from '@/lib/auth'
import { z } from 'zod'

const AnonymousLoginSchema = z.object({
  anonymousName: z.string().min(3).max(50),
  password: z.string().min(6),
})

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const data = AnonymousLoginSchema.parse(body)

    // Find user by anonymous name
    const user = await User.findOne({ anonymousName: data.anonymousName }).select('+password')
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid anonymous identity or password' },
        { status: 401 }
      )
    }

    // Check password
    const isPasswordValid = await user.comparePassword(data.password)
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid anonymous identity or password' },
        { status: 401 }
      )
    }

    // Create token
    const token = await createToken({
      userId: user._id.toString(),
      anonymousName: user.anonymousName,
      role: user.role,
    })

    // Set cookie
    await setAuthCookie(token)

    return NextResponse.json(
      {
        success: true,
        user: {
          userId: user._id,
          anonymousName: user.anonymousName,
          role: user.role,
        },
      },
      { status: 200 }
    )
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input' },
        { status: 400 }
      )
    }

    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Failed to login' },
      { status: 500 }
    )
  }
}
