import mongoose, { Schema, Document } from 'mongoose'

export interface IFeedback extends Document {
  studentId: string
  category: 'academic' | 'infrastructure' | 'events' | 'concerns'
  title: string
  description: string
  rating?: number
  attachments?: string[]
  status: 'pending' | 'reviewed' | 'resolved'
  adminNotes?: string
  createdAt: Date
  updatedAt: Date
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    studentId: {
      type: String,
      required: true,
      index: true,
    },
    category: {
      type: String,
      enum: ['academic', 'infrastructure', 'events', 'concerns'],
      required: [true, 'Please select a category'],
    },
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    attachments: [String],
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending',
    },
    adminNotes: String,
  },
  { timestamps: true }
)

export default mongoose.models.Feedback ||
  mongoose.model<IFeedback>('Feedback', FeedbackSchema)
