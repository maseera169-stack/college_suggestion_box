import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Feedback from '@/lib/models/Feedback'
import { getCurrentUser } from '@/lib/auth'
import { z } from 'zod'

const UpdateFeedbackSchema = z.object({
  status: z.enum(['pending', 'reviewed', 'resolved']).optional(),
  adminNotes: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const user = await getCurrentUser()
    if (!user || user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const status = searchParams.get('status')

    const query: Record<string, any> = {}
    if (category) query.category = category
    if (status) query.status = status

    const feedback = await Feedback.find(query).sort({ createdAt: -1 }).limit(100)

    return NextResponse.json({
      success: true,
      feedback,
    })
  } catch (error) {
    console.error('Admin feedback fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await dbConnect()

    const user = await getCurrentUser()
    if (!user || user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { id, ...updateData } = await request.json()
    const data = UpdateFeedbackSchema.parse(updateData)

    const feedback = await Feedback.findByIdAndUpdate(
      id,
      data,
      { new: true }
    )

    if (!feedback) {
      return NextResponse.json(
        { error: 'Feedback not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      feedback,
    })
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Feedback update error:', error)
    return NextResponse.json(
      { error: 'Failed to update feedback' },
      { status: 500 }
    )
  }
}
