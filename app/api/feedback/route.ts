import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Feedback from '@/lib/models/Feedback'
import { getCurrentUser } from '@/lib/auth'
import { z } from 'zod'

const FeedbackSchema = z.object({
  category: z.enum(['academic', 'infrastructure', 'events', 'concerns']),
  title: z.string().min(1).max(100),
  description: z.string().min(1).max(2000),
  rating: z.number().min(1).max(5).optional(),
})

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const data = FeedbackSchema.parse(body)

    const feedback = await Feedback.create({
      studentId: user.userId,
      ...data,
    })

    return NextResponse.json(
      {
        success: true,
        feedback,
      },
      { status: 201 }
    )
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Feedback creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create feedback' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Students can only see their own feedback
    const query = user.role === 'student' ? { studentId: user.userId } : {}

    const feedback = await Feedback.find(query).sort({ createdAt: -1 })

    return NextResponse.json({
      success: true,
      feedback,
    })
  } catch (error) {
    console.error('Feedback fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    )
  }
}
