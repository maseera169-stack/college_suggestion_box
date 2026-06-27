'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/hooks/useAuth'
import { useEffect, useState } from 'react'
import { AnonymousAccessModal } from '@/components/AnonymousAccessModal'
import { Button } from '@/components/ui/button'

export default function Home() {
  const router = useRouter()
const { isAuthenticated, user, isLoading } = useAuth()
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
  if (isLoading) return;

  if (isAuthenticated && user) {
    router.replace(user.role === "admin" ? "/admin" : "/dashboard");
  }
}, [isLoading, isAuthenticated, user, router]);
 if (isLoading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      Loading...
    </div>
  )
}

if (isAuthenticated) {
  return null
}

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center space-y-12">
        {/* College Branding Section */}
        <div className="space-y-4">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-2xl font-bold text-primary-foreground">CB</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
            Help Us Build A Better Campus
          </h1>
        </div>

        {/* Mascot Area Placeholder */}
        <div className="h-64 bg-card border-2 border-dashed border-border rounded-2xl flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="text-6xl">🤖</div>
            <p className="text-muted-foreground text-sm">
              Animated mascot character will be displayed here
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          onClick={() => setShowModal(true)}
          size="lg"
          className="bg-primary hover:bg-primary/90 w-full md:w-auto"
        >
          Get Started
        </Button>

        {/* Admin Link */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-3">Are you an administrator?</p>
          <Button
            variant="outline"
            onClick={() => router.push('/admin-login')}
            className="w-full md:w-auto"
          >
            Admin Login
          </Button>
        </div>
      </div>

      {/* Anonymous Access Modal */}
      {showModal && (
        <AnonymousAccessModal
          onClose={() => setShowModal(false)}
        />
      )}
    </main>
  )
}
