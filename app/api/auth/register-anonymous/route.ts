import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { createToken, setAuthCookie } from '@/lib/auth'
import { z } from 'zod'

const AnonymousRegisterSchema = z.object({
  anonymousName: z.string().min(3).max(50),
  password: z.string().min(6),
})

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const data = AnonymousRegisterSchema.parse(body)

    // Check if anonymous name already exists
    const existingUser = await User.findOne({ anonymousName: data.anonymousName })
    if (existingUser) {
      return NextResponse.json(
        { error: 'This anonymous identity is already taken. Please choose another.' },
        { status: 409 }
      )
    }

    // Create new user
    const user = new User({
      anonymousName: data.anonymousName,
      password: data.password,
      role: 'student',
    })

    await user.save()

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
      { status: 201 }
    )
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input' },
        { status: 400 }
      )
    }

    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Failed to create anonymous identity' },
      { status: 500 }
    )
  }
}
