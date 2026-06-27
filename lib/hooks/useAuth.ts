import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { useRouter } from 'next/navigation'

interface User {
  userId: string
  anonymousName: string
  role: 'student' | 'admin'
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useAuth() {
  const router = useRouter()
  const { data, error, isLoading, mutate } = useSWR('/api/auth/me', fetcher)
  const user=data?.user??null
  //const [user, setUser] = useState<User | null>(null)


  // useEffect(() => {
  //   if (data?.user) {
  //     setUser(data.user)
  //   }
  // }, [data])

  const loginAnonymous = async (anonymousName: string, password: string, isNewIdentity: boolean) => {
    try {
      const endpoint = isNewIdentity ? '/api/auth/register-anonymous' : '/api/auth/login-anonymous'
      
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ anonymousName, password }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Authentication failed')
      }

      const data = await res.json()
    
      await mutate()
      router.push(data.user.role === 'admin' ? '/admin' : '/dashboard')
      return data
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const loginAdmin = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Admin login failed')
      }

      const data = await res.json()
      
      await mutate()
      router.push('/admin')
      return data
    } catch (error) {
      console.error('Admin login error:', error)
      throw error
    }
  }

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
      })
  
      await mutate()
      router.push('/')
    } catch (error) {
      console.error('Logout error:', error)
      throw error
    }
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    loginAnonymous,
    loginAdmin,
    logout,
    mutate,
  }
}
