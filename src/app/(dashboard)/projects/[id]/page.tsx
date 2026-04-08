import { ArrowLeft, MapPin, Calendar, Users, FileText, CheckSquare, Activity, Settings, HardHat } from 'lucide-react'
import Link from 'next/link'

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  
  // Mock Data
  const project = {
    id: resolvedParams.id,
    name: 'Downtown Plaza',
    description: 'A large commercial plaza in the city center with 3 levels of underground parking, retail spaces, and a public park.',
    status: 'Active',
    location: '40.7128° N, 74.0060° W',
    start_date: '2023-01-15',
    end_date: '2024-12-30',
    progress: 45,
    budget: '$12.5M',
    spent: '$5.4M'
  }

  const tasks = [
    { id: 1, title: 'Foundation Excavation', status: 'Completed', assignee: 'John Doe' },
    { id: 2, title: 'Concrete Pouring - Level B3', status: 'In Progress', assignee: 'Sarah Smith' },
    { id: 3, title: 'Steel Framework - Main Tower', status: 'To Do', assignee: 'Mike Johnson' },
  ]

  const files = [
    { id: 1, name: 'Architectural Blueprint v2.pdf', date: 'Oct 12, 2023', size: '14 MB' },
    { id: 2, name: 'City Construction Permit.jpeg', date: 'Nov 01, 2023', size: '2 MB' },
    { id: 3, name: 'Q3 Environmental Review.docx', date: 'Dec 15, 2023', size: '1 MB' },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <Link href="/projects" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to projects
      </Link>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-8 border-b border-slate-100 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{project.name}</h1>
                <span className="px-3 py-1 rounded-full border bg-blue-50 text-blue-700 border-blue-200 text-xs font-bold uppercase tracking-wider">
                  {project.status}
                </span>
              </div>
              <p className="text-slate-600 max-w-2xl text-base leading-relaxed">{project.description}</p>
              
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
                <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                  {project.location}
                </div>
                <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                  {project.start_date} to {project.end_date}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 min-w-[280px]">
              <div className="mb-4">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-bold text-slate-700">Project Progress</span>
                  <span className="text-sm font-extrabold text-blue-600">{project.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Budget</p>
                  <p className="text-lg font-bold text-slate-900">{project.budget}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Spent</p>
                  <p className="text-lg font-bold text-emerald-600">{project.spent}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 px-6 sm:px-8 py-4 border-b border-slate-200 flex space-x-6 overflow-x-auto">
          <button className="text-blue-600 border-b-2 border-blue-600 pb-4 -mb-4 font-semibold text-sm whitespace-nowrap">Overview</button>
          <button className="text-slate-500 hover:text-slate-700 hover:border-slate-300 border-b-2 border-transparent pb-4 -mb-4 font-medium text-sm whitespace-nowrap">Tasks</button>
          <button className="text-slate-500 hover:text-slate-700 hover:border-slate-300 border-b-2 border-transparent pb-4 -mb-4 font-medium text-sm whitespace-nowrap">Documents</button>
          <button className="text-slate-500 hover:text-slate-700 hover:border-slate-300 border-b-2 border-transparent pb-4 -mb-4 font-medium text-sm whitespace-nowrap">Team</button>
          <button className="text-slate-500 hover:text-slate-700 hover:border-slate-300 border-b-2 border-transparent pb-4 -mb-4 font-medium text-sm whitespace-nowrap">Settings</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center">
                <CheckSquare className="w-5 h-5 mr-2 text-blue-600" />
                Recent Tasks
              </h2>
              <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All Tasks</button>
            </div>
            <div className="space-y-4">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all">
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-900">{task.title}</span>
                    <span className="text-xs text-slate-500 mt-1 flex items-center">
                      <HardHat className="w-3 h-3 mr-1" />
                      Assigned to: {task.assignee}
                    </span>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                    task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-indigo-600" />
                Important Documents
              </h2>
              <button className="text-sm font-medium text-blue-600 hover:text-blue-700">Upload New</button>
            </div>
            <ul className="divide-y divide-slate-100 border border-slate-100 rounded-lg overflow-hidden">
              {files.map((file) => (
                <li key={file.id} className="p-4 hover:bg-slate-50 flex items-center justify-between group">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition-colors" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{file.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{file.date} &bull; {file.size}</p>
                    </div>
                  </div>
                  <button className="text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">Download</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-emerald-600" />
              Project Activity
            </h2>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
               {[
                 { action: 'Updated task status', time: '2 hours ago', user: 'Mike J.' },
                 { action: 'Uploaded Blueprint v2.pdf', time: '1 day ago', user: 'Sarah S.' },
                 { action: 'Changed phase to Active', time: '3 days ago', user: 'Admin' },
               ].map((log, i) => (
                 <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                       <Activity className="w-4 h-4" />
                     </div>
                     <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                         <div className="flex items-center justify-between space-x-2 mb-1">
                             <div className="font-bold text-slate-900 text-sm">{log.action}</div>
                         </div>
                         <div className="text-slate-500 text-xs flex justify-between">
                           <span>by {log.user}</span>
                           <span>{log.time}</span>
                         </div>
                     </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
