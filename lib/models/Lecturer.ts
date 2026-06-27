import mongoose, { Schema, Document } from 'mongoose'

export interface ILecturer extends Document {
  name: string
  email: string
  department: string
  subject: string
  rating?: number
  feedbackCount?: number
  createdAt: Date
}

const LecturerSchema = new Schema<ILecturer>(
  {
    name: {
      type: String,
      required: [true, 'Please provide lecturer name'],
    },
    email: {
      type: String,
      required: [true, 'Please provide lecturer email'],
      unique: true,
      lowercase: true,
    },
    department: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: [true, 'Please provide subject'],
    },
    rating: {
      type: Number,
      default: 0,
    },
    feedbackCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

export default mongoose.models.Lecturer ||
  mongoose.model<ILecturer>('Lecturer', LecturerSchema)
