'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { LogOut, BookOpen, Building2, Calendar, AlertCircle } from 'lucide-react'

const categories = [
  {
    id: 'academic',
    label: 'Academic Feedback',
    description: 'Suggestions regarding lecturers and subjects',
    icon: BookOpen,
    color: 'bg-primary',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    description: 'Report campus infrastructure issues',
    icon: Building2,
    color: 'bg-secondary',
  },
  {
    id: 'events',
    label: 'Events & Activities',
    description: 'Feedback and suggestions for events',
    icon: Calendar,
    color: 'bg-accent',
  },
  {
    id: 'concerns',
    label: 'Other Concerns',
    description: 'Report concerns, harassment, or general suggestions',
    icon: AlertCircle,
    color: 'bg-primary',
  },
]

export function StudentDashboard() {
  const { user, logout } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleCategoryClick = (categoryId: string) => {
    // Navigate to category page or show module
    setSelectedCategory(categoryId)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">CB</span>
            </div>
            <span className="text-lg font-semibold text-foreground">Feedback Portal</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm">{user?.anonymousName}</span>
            <Button
              onClick={() => logout()}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Exit
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-3">Share Your Feedback</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose a category below to share your feedback and help us improve your college experience
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="group p-8 bg-card border border-border rounded-xl hover:border-primary transition-all duration-300 hover:shadow-lg hover:scale-105 text-left"
              >
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {category.label}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {category.description}
                </p>
              </button>
            )
          })}
        </div>
      </main>
    </div>
  )
}
