# College Feedback Portal

An anonymous student feedback system for collecting and managing feedback across multiple categories (Academic, Infrastructure, Events, and Concerns).

## Features

- **Anonymous Feedback**: Students can submit feedback without revealing their identity
- **Multiple Categories**: Organize feedback into 4 categories:
  - Academic (teaching quality, course content)
  - Infrastructure (facilities, amenities)
  - Events (campus events, activities)
  - Concerns (general concerns and suggestions)
- **Admin Dashboard**: Administrators can view, filter, and manage feedback
- **Status Tracking**: Track feedback status (Pending, Reviewed, Resolved)
- **Role-Based Access**: Separate interfaces for students and administrators
- **Secure Authentication**: JWT-based authentication with password hashing

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS v4
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with bcryptjs password hashing
- **Data Fetching**: SWR for client-side caching
- **UI Components**: shadcn/ui with Lucide icons

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or cloud instance)
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd college-feedback
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Update `.env.local` with your configuration**
   ```env
   # MongoDB connection string
   MONGODB_URI=mongodb://localhost:27017/college-feedback
   
   # Generate a secure JWT secret
   JWT_SECRET=$(openssl rand -base64 32)
   
   NODE_ENV=development
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

6. **Open browser**
   Visit `http://localhost:3000`

## User Roles

### Student Account
- View landing page with feedback categories
- Submit anonymous feedback with ratings
- Track status of submitted feedback
- View feedback history

### Admin Account
- View all submitted feedback
- Filter feedback by category and status
- Update feedback status (Pending → Reviewed → Resolved)
- Add admin notes to feedback
- View dashboard statistics

## Database Schema

### User
- email (unique)
- password (hashed)
- role (student | admin)
- department (optional)
- semester (optional)
- createdAt, updatedAt

### Feedback
- studentId (UUID)
- category (academic | infrastructure | events | concerns)
- title (max 100 chars)
- description (max 2000 chars)
- rating (1-5, optional)
- status (pending | reviewed | resolved)
- adminNotes (optional)
- createdAt, updatedAt

### Lecturer
- name
- email (unique)
- department
- subject
- rating (average)
- feedbackCount
- createdAt, updatedAt

## API Routes

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Feedback
- `GET /api/feedback` - Get user's feedback (students) or all feedback (admins)
- `POST /api/feedback` - Submit new feedback
- `GET /api/admin/feedback` - Get filtered feedback (admin only)
- `PATCH /api/admin/feedback` - Update feedback status and notes (admin only)

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── admin/            # Admin dashboard page
│   ├── dashboard/        # Student dashboard page
│   ├── page.tsx          # Landing page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── AuthModal.tsx     # Login/signup modal
│   ├── StudentDashboard.tsx
│   ├── AdminDashboard.tsx
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── db.ts             # MongoDB connection
│   ├── auth.ts           # Authentication utilities
│   ├── models/           # Mongoose models
│   └── hooks/            # React hooks
└── public/               # Static assets
```

## Color Scheme

- **Background**: #0F172A (Dark slate)
- **Primary**: #3B82F6 (Blue)
- **Secondary**: #14B8A6 (Teal)
- **Accent**: #EC4899 (Pink)
- **Foreground**: #F1F5F9 (Light gray)
- **Muted**: #475569 (Gray)

## Security Notes

- All passwords are hashed with bcryptjs before storing
- JWT tokens are stored in httpOnly cookies
- Student identities are never exposed to admins
- Admin operations require verified admin role
- Form inputs are validated with Zod

## Development

### Create test accounts

1. Navigate to `http://localhost:3000`
2. Click "Get Started"
3. Create a student account (role: Student)
4. Create an admin account (role: Administrator) with a different email

### Submit test feedback

1. Log in as a student
2. Click "Submit Feedback"
3. Select a category
4. Fill in title and description
5. Optionally add a rating
6. Submit

### Review feedback (Admin)

1. Log in as administrator
2. View all feedback on the dashboard
3. Filter by category or status
4. Click to expand feedback details
5. Update status and add admin notes

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Set MongoDB Atlas for production

1. Create MongoDB Atlas cluster
2. Copy connection string
3. Set `MONGODB_URI` in Vercel environment variables
4. Deploy

## License

MIT

## Support

For issues or questions, please open an issue on the repository.
