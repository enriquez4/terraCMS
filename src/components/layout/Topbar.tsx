'use client'

import { Bell, Search, User, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function Topbar() {
  const supabase = createClient()
  const router = useRouter()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
      <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full max-w-md transition-shadow focus-within:shadow-sm focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
        <Search className="w-4 h-4 text-gray-500 mr-2" />
        <input 
          type="text" 
          placeholder="Search projects, tasks, or GIS layers..." 
          className="bg-transparent border-none outline-none text-sm w-full text-gray-700"
        />
      </div>
      <div className="flex items-center space-x-4">
        <button className="relative p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="h-8 w-px bg-gray-200 mx-1"></div>
        <div className="flex items-center space-x-3">
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-sm font-semibold text-gray-700">Account</span>
            <span className="text-xs text-gray-500">Manager</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
             <User className="w-5 h-5" />
          </div>
          <button onClick={handleSignOut} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors" title="Sign out">
             <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
