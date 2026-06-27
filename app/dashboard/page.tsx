'use client'

import { useAuth } from '@/lib/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { StudentDashboard } from '@/components/StudentDashboard'

export default function DashboardPage() {
  const { isAuthenticated, isLoading, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/')
    }
    if (isAuthenticated && user?.role === 'admin') {
      router.replace('/admin')
    }
  }, [isAuthenticated, isLoading, user, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    )
  }

 if (!isAuthenticated) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      Redirecting...
    </div>
  )
}
  return <StudentDashboard />
}
