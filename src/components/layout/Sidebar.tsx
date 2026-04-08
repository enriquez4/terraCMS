'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Map, FolderKanban, CheckSquare, ShieldCheck, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRole } from '@/providers/RoleProvider'

const allNavItems = [
  { name: 'Admin Panel', href: '/admin', roles: ['admin'], icon: ShieldCheck },
  { name: 'Dashboard Layouts', href: '/dashboard', roles: ['admin', 'project_manager'], icon: LayoutDashboard }, 
  { name: 'Projects', href: '/projects', roles: ['admin', 'project_manager'], icon: FolderKanban },
  { name: 'GIS Map', href: '/map', roles: ['admin', 'project_manager', 'engineer'], icon: Map },
  { name: 'Tasks', href: '/tasks', roles: ['admin', 'project_manager', 'engineer', 'worker'], icon: CheckSquare },
  { name: 'Field Documents', href: '/files', roles: ['admin', 'project_manager', 'engineer', 'worker'], icon: FileText }
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, loading } = useRole()

  if (loading || !user) return <aside className="w-64 bg-slate-900 min-h-screen border-r border-slate-800 animate-pulse"></aside>

  const filteredNav = allNavItems.filter(item => item.roles.includes(user.role))

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex hidden md:flex flex-col border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-8 h-8 text-blue-500" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">TerraBuild</h1>
        </div>
        <p className="text-slate-400 text-[11px] mt-2 tracking-wide uppercase font-semibold">Construction Management</p>
        
        <div className="mt-4 flex flex-col p-3 bg-slate-800/50 rounded-lg border border-slate-700">
           <span className="text-xs text-slate-400">Logged in as:</span>
           <span className="text-sm font-semibold text-slate-200 truncate">{user.full_name}</span>
           <div className="mt-2 inline-flex items-center self-start px-2 py-0.5 bg-blue-500/10 border border-blue-500/30 rounded text-[10px] text-blue-400 uppercase tracking-wider font-bold">
             {user.role.replace('_', ' ')}
           </div>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-2">
        {filteredNav.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard' && item.href !== '/admin')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200',
                isActive
                  ? 'bg-blue-600/90 text-white shadow-lg shadow-blue-500/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-semibold text-sm">{item.name}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
