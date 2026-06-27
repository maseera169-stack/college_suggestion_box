'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/hooks/useAuth'
import { Button } from '@/components/ui/button'
import {
  LogOut,
  MessageSquare,
  BookOpen,
  BarChart3,
  Users,
  CheckCircle,
  Clock,
  CheckCheck,
  ChevronDown,
  Settings,
} from 'lucide-react'
import useSWR from 'swr'

interface Feedback {
  _id: string
  category: 'academic' | 'infrastructure' | 'events' | 'concerns'
  title: string
  description: string
  rating?: number
  status: 'pending' | 'reviewed' | 'resolved'
  adminNotes?: string
  createdAt: string
  studentId: string
}

const categoryConfig = {
  academic: {
    icon: BookOpen,
    color: 'bg-primary',
    label: 'Academic',
  },
  infrastructure: {
    icon: BarChart3,
    color: 'bg-secondary',
    label: 'Infrastructure',
  },
  events: {
    icon: Users,
    color: 'bg-accent',
    label: 'Events',
  },
  concerns: {
    icon: MessageSquare,
    color: 'bg-primary',
    label: 'Concerns',
  },
}

const statusConfig = {
  pending: {
    icon: Clock,
    color: 'bg-yellow-500/10 text-yellow-400',
    label: 'Pending',
  },
  reviewed: {
    icon: CheckCircle,
    color: 'bg-blue-500/10 text-blue-400',
    label: 'Reviewed',
  },
  resolved: {
    icon: CheckCheck,
    color: 'bg-green-500/10 text-green-400',
    label: 'Resolved',
  },
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function AdminDashboard() {
  const { user, logout } = useAuth()
  const [categoryFilter, setCategoryFilter] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [adminNotes, setAdminNotes] = useState('')
  const [newStatus, setNewStatus] = useState<'pending' | 'reviewed' | 'resolved'>('pending')

  const query = new URLSearchParams()
  if (categoryFilter) query.append('category', categoryFilter)
  if (statusFilter) query.append('status', statusFilter)

  const { data, isLoading, mutate } = useSWR(
    `/api/admin/feedback?${query.toString()}`,
    fetcher
  )

  const feedback: Feedback[] = data?.feedback || []

  // Calculate statistics
  const stats = {
    total: feedback.length,
    pending: feedback.filter((f) => f.status === 'pending').length,
    reviewed: feedback.filter((f) => f.status === 'reviewed').length,
    resolved: feedback.filter((f) => f.status === 'resolved').length,
  }

  const handleStatusChange = async (id: string, status: 'pending' | 'reviewed' | 'resolved') => {
    try {
      const res = await fetch('/api/admin/feedback', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          status,
          adminNotes,
        }),
      })

      if (res.ok) {
        await mutate()
        setEditingId(null)
        setAdminNotes('')
      }
    } catch (error) {
      console.error('Failed to update feedback:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm">{user?.email}</span>
            <Button
              onClick={() => logout()}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Total Feedback</p>
            <p className="text-3xl font-bold text-foreground">{stats.total}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Pending</p>
            <p className="text-3xl font-bold text-yellow-400">{stats.pending}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Reviewed</p>
            <p className="text-3xl font-bold text-blue-400">{stats.reviewed}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Resolved</p>
            <p className="text-3xl font-bold text-green-400">{stats.resolved}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 bg-input border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Categories</option>
                <option value="academic">Academic</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="events">Events</option>
                <option value="concerns">Concerns</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-input border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="reviewed">Reviewed</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Feedback</h2>

          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading feedback...</div>
          ) : feedback.length === 0 ? (
            <div className="text-center py-12 bg-card border border-border rounded-lg">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No feedback found.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {feedback.map((item) => {
                const config = categoryConfig[item.category]
                const Icon = config.icon
                const statusConfig_ = statusConfig[item.status]
                const StatusIcon = statusConfig_.icon

                return (
                  <div key={item._id} className="bg-card border border-border rounded-lg overflow-hidden">
                    {/* Header */}
                    <div
                      className="p-6 cursor-pointer hover:bg-slate-800 transition-colors"
                      onClick={() =>
                        setExpandedId(expandedId === item._id ? null : item._id)
                      }
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div
                            className={`w-10 h-10 ${config.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                          >
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {config.label} • {new Date(item.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig_.color}`}>
                            {statusConfig_.label}
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-muted-foreground transition-transform ${
                              expandedId === item._id ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Expanded Content */}
                    {expandedId === item._id && (
                      <div className="border-t border-border px-6 py-4 bg-slate-900/50">
                        <div className="space-y-4">
                          {/* Description */}
                          <div>
                            <p className="text-sm font-medium text-muted-foreground mb-2">Description</p>
                            <p className="text-foreground">{item.description}</p>
                          </div>

                          {/* Rating */}
                          {item.rating && (
                            <div>
                              <p className="text-sm font-medium text-muted-foreground mb-2">Rating</p>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <span
                                    key={i}
                                    className={i < item.rating! ? 'text-yellow-400' : 'text-muted-foreground'}
                                  >
                                    ★
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Admin Controls */}
                          {editingId === item._id ? (
                            <div className="space-y-3 border-t border-border pt-4 mt-4">
                              <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                  Status
                                </label>
                                <select
                                  value={newStatus}
                                  onChange={(e) =>
                                    setNewStatus(e.target.value as 'pending' | 'reviewed' | 'resolved')
                                  }
                                  className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="reviewed">Reviewed</option>
                                  <option value="resolved">Resolved</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                  Admin Notes
                                </label>
                                <textarea
                                  value={adminNotes}
                                  onChange={(e) => setAdminNotes(e.target.value)}
                                  rows={3}
                                  placeholder="Add notes about this feedback..."
                                  className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                              </div>

                              <div className="flex gap-2">
                                <Button
                                  onClick={() => handleStatusChange(item._id, newStatus)}
                                  className="flex-1 bg-primary hover:bg-primary/90"
                                >
                                  Save
                                </Button>
                                <Button
                                  onClick={() => setEditingId(null)}
                                  variant="outline"
                                  className="flex-1"
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <>
                              {item.adminNotes && (
                                <div>
                                  <p className="text-sm font-medium text-muted-foreground mb-2">Admin Notes</p>
                                  <p className="text-foreground text-sm">{item.adminNotes}</p>
                                </div>
                              )}

                              <Button
                                onClick={() => {
                                  setEditingId(item._id)
                                  setNewStatus(item.status)
                                  setAdminNotes(item.adminNotes || '')
                                }}
                                className="w-full bg-primary hover:bg-primary/90"
                              >
                                Update Status
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
