'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { CheckSquare, PlusSquare, ArrowRight } from 'lucide-react'
import { useRole } from '@/providers/RoleProvider'

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const { user, can } = useRole()
  const supabase = createClient()

  // New task form state
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDesc, setNewTaskDesc] = useState('')
  const [selectedProjectId, setSelectedProjectId] = useState('')
  const [selectedUserId, setSelectedUserId] = useState('')

  useEffect(() => {
    fetchData()
  }, [user])

  async function fetchData() {
    if (!user) return

    // If Worker, fetch only assigned tasks. If Admin/PM, fetch all/managed tasks.
    let taskQuery = supabase.from('tasks').select('*, projects(name), users(full_name, email)').order('created_at', { ascending: false })
    
    if (user.role === 'worker') {
      taskQuery = taskQuery.eq('assigned_to', user.id)
    }
    
    const { data: tData } = await taskQuery
    if (tData) setTasks(tData)

    if (can('assign:task')) {
      const { data: pData } = await supabase.from('projects').select('id, name')
      const { data: uData } = await supabase.from('users').select('id, full_name, role, email')
      if (pData) setProjects(pData)
      if (uData) setUsers(uData)
    }
  }

  async function handleCreateTask(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedProjectId || !selectedUserId) return alert("Select Project & User")
    
    const { error } = await supabase.from('tasks').insert([{
      title: newTaskTitle,
      description: newTaskDesc,
      project_id: selectedProjectId,
      assigned_to: selectedUserId,
      status: 'pending'
    }])

    if (!error) {
      setNewTaskTitle('')
      setNewTaskDesc('')
      fetchData()
      alert('Task Assigned!')
    } else {
      alert(error.message)
    }
  }

  async function updateStatus(taskId: string, newStatus: string) {
    const { error } = await supabase.from('tasks').update({ status: newStatus }).eq('id', taskId)
    if (!error) fetchData()
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <CheckSquare className="w-10 h-10 text-blue-600 bg-blue-100 p-2 rounded-xl" />
          <h1 className="text-3xl font-bold text-slate-800">Task Management</h1>
        </div>
      </div>

      {can('assign:task') && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8 flex flex-col xl:flex-row gap-6">
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
              <PlusSquare className="w-5 h-5 mr-2 text-emerald-600" /> Delegate New Task
            </h2>
            <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Task Title" required value={newTaskTitle} onChange={e=>setNewTaskTitle(e.target.value)} className="border p-2 rounded" />
              <select required value={selectedProjectId} onChange={e=>setSelectedProjectId(e.target.value)} className="border p-2 rounded">
                 <option value="">Select Target Project...</option>
                 {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <input type="text" placeholder="Short description" required value={newTaskDesc} onChange={e=>setNewTaskDesc(e.target.value)} className="border p-2 rounded" />
              <select required value={selectedUserId} onChange={e=>setSelectedUserId(e.target.value)} className="border p-2 rounded">
                 <option value="">Assign to Engineer/Worker...</option>
                 {users.map(u => <option key={u.id} value={u.id}>{u.full_name || u.email} ({u.role})</option>)}
              </select>
              <button type="submit" className="md:col-span-2 bg-slate-900 text-white font-medium py-2 rounded-lg hover:bg-slate-800">Assign Task</button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {tasks.length > 0 ? (
          <ul className="divide-y divide-slate-200">
            {tasks.map((task: any) => (
              <li key={task.id} className="p-6 hover:bg-slate-50 transition-colors">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <div>
                    <h3 className="font-bold text-slate-800 flex items-center">
                      {task.title}
                      {can('assign:task') && <span className="ml-3 text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200">For: {task.users?.full_name || task.users?.email}</span>}
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">{task.description}</p>
                    <div className="mt-2 text-xs font-semibold text-slate-400">Project: {task.projects?.name || 'Unknown'}</div>
                  </div>
                  
                  <div className="mt-4 sm:mt-0 flex items-center space-x-3">
                     <span className={`px-3 py-1 text-xs font-bold rounded-full border uppercase ${task.status === 'completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-amber-100 text-amber-800 border-amber-200'}`}>
                        {task.status}
                     </span>
                     
                     {can('update:task_status') && task.status !== 'completed' && (
                       <button onClick={() => updateStatus(task.id, 'completed')} className="text-xs flex items-center bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded transition">
                         Mark Done <ArrowRight className="w-3 h-3 ml-1" />
                       </button>
                     )}
                     {can('update:task_status') && task.status === 'completed' && (
                       <button onClick={() => updateStatus(task.id, 'pending')} className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-1.5 rounded transition">
                         Reopen
                       </button>
                     )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
           <div className="p-8 text-center text-slate-500">No active tasks found in your dashboard view.</div>
        )}
      </div>
    </div>
  )
}
