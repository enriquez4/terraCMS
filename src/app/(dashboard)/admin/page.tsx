'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { ShieldCheck, Users, FolderKanban, Trash2, Edit } from 'lucide-react'

export default function AdminDashboard() {
  const [users, setUsers] = useState<any[]>([])
  const [stats, setStats] = useState({ users: 0, projects: 0 })
  const supabase = createClient()

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    const { data: usersData } = await supabase.from('users').select('*').order('created_at', { ascending: false })
    const { count: usersCount } = await supabase.from('users').select('*', { count: 'exact', head: true })
    const { count: projectsCount } = await supabase.from('projects').select('*', { count: 'exact', head: true })

    if (usersData) setUsers(usersData)
    setStats({ users: usersCount || 0, projects: projectsCount || 0 })
  }

  async function handleRoleChange(userId: string, newRole: string) {
    const { error } = await supabase.from('users').update({ role: newRole }).eq('id', userId)
    if (!error) {
      alert(`User role updated to ${newRole}!`)
      fetchData()
    } else {
      alert('Failed to update role. ' + error.message)
    }
  }

  async function handleDeleteUser(userId: string) {
    if (!confirm('Are you sure you want to delete this user completely?')) return
    
    // Deletes from public.users (cascade logic typically handles auth cleanup in secure backends)
    const { error } = await supabase.from('users').delete().eq('id', userId)
    if (!error) {
      alert('User removed from system.')
      fetchData()
    } else {
      alert('Deletion failed: ' + error.message)
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center space-x-3 mb-8">
        <ShieldCheck className="w-10 h-10 text-indigo-600 bg-indigo-100 p-2 rounded-xl" />
        <h1 className="text-3xl font-bold text-slate-800">Admin Control Panel</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="bg-blue-50 p-4 rounded-full text-blue-600">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total System Users</p>
            <p className="text-3xl font-bold text-slate-900">{stats.users}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="bg-emerald-50 p-4 rounded-full text-emerald-600">
            <FolderKanban className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Projects</p>
            <p className="text-3xl font-bold text-slate-900">{stats.projects}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="text-lg font-semibold text-slate-800">User Account Management</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-600">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">User Email</th>
                <th className="px-6 py-3">Full Name</th>
                <th className="px-6 py-3">Current Role</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{user.email}</td>
                  <td className="px-6 py-4">{user.full_name || 'N/A'}</td>
                  <td className="px-6 py-4">
                    <select 
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                    >
                      <option value="admin">Admin</option>
                      <option value="project_manager">Project Manager</option>
                      <option value="engineer">Engineer</option>
                      <option value="worker">Worker</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleDeleteUser(user.id)}
                      className="font-medium text-red-600 hover:text-red-800 flex items-center bg-red-50 px-3 py-1.5 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4 mr-1.5" /> Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
