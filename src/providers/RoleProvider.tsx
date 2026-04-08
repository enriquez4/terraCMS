'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export type UserRole = 'admin' | 'project_manager' | 'engineer' | 'worker'

export interface UserContextData {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
}

export interface RoleContextType {
  user: UserContextData | null;
  loading: boolean;
  can: (action: string, resource?: any) => boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined)

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserContextData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function resolveUser() {
      try {
        const supabase = createClient()
        const { data: { user: authUser } } = await supabase.auth.getUser()
        if (authUser) {
          const { data: profile } = await supabase.from('users').select('*').eq('id', authUser.id).single()
          if (profile) {
            setUser(profile as UserContextData)
          }
        }
      } catch (e) {
        console.error('RoleProvider fetch error', e)
      } finally {
        setLoading(false)
      }
    }
    resolveUser()
  }, [])

  // Centralized Permission Matrix
  const can = (action: string, resource?: any) => {
    if (!user) return false;
    if (user.role === 'admin') return true; // Admins override everything

    switch (action) {
      case 'create:project':
        return user.role === 'project_manager';
      case 'assign:task':
        return user.role === 'project_manager';
      case 'upload:file':
        return ['project_manager', 'engineer', 'worker'].includes(user.role);
      case 'view:map':
        return ['project_manager', 'engineer'].includes(user.role);
      case 'flag:map_location':
        return user.role === 'engineer';
      case 'approve:milestone':
        return user.role === 'engineer';
      case 'update:task_status':
        return ['worker', 'project_manager'].includes(user.role);
      case 'delete:data':
        return false;
      default:
        return false;
    }
  }

  return (
    <RoleContext.Provider value={{ user, loading, can }}>
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const context = useContext(RoleContext)
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider')
  }
  return context
}
