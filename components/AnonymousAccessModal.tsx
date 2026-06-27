'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { AlertCircle, Loader2 } from 'lucide-react'

interface AnonymousAccessModalProps {
  onClose: () => void
}

export function AnonymousAccessModal({ onClose }: AnonymousAccessModalProps) {
  const { loginAnonymous } = useAuth()
  const [anonymousName, setAnonymousName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [mode, setMode] = useState<'login' | 'create'>('login')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      if (!anonymousName.trim() || !password.trim()) {
        throw new Error('Please fill in all fields')
      }

      await loginAnonymous(anonymousName, password, mode === 'create')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-card border border-border rounded-2xl max-w-md w-full p-8 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {mode === 'login' ? 'Sign In' : 'Create Anonymous Identity'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {mode === 'login'
              ? 'Use your existing anonymous identity'
              : 'Create a new anonymous identity to provide feedback'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Anonymous Name Field */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Anonymous Name
            </label>
            <input
              type="text"
              value={anonymousName}
              onChange={(e) => setAnonymousName(e.target.value)}
              placeholder="e.g., SilentWolf"
              className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
            <p className="text-xs text-muted-foreground mt-1">
              This will be your unique identifier for feedback submissions
            </p>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-3 p-3 bg-destructive/10 border border-destructive rounded-lg">
              <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading || !anonymousName.trim() || !password.trim()}
            className="w-full bg-primary hover:bg-primary/90 flex items-center justify-center gap-2"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {mode === 'login' ? 'Sign In' : 'Create Identity & Continue'}
          </Button>
        </form>

        {/* Mode Toggle */}
        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground text-center mb-3">
            {mode === 'login' ? "Don't have an identity?" : 'Already have an identity?'}
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setMode(mode === 'login' ? 'create' : 'login')
              setError('')
            }}
            className="w-full"
            disabled={isLoading}
          >
            {mode === 'login' ? 'Create New Identity' : 'Sign In With Existing'}
          </Button>
        </div>

        {/* Privacy Notice */}
        <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
          <p className="text-xs text-muted-foreground text-center">
            ✓ Your identity is completely anonymous. Administrators will never see your real name.
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors text-center w-full"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
