import Link from 'next/link'
import { Plus, Search, MoreVertical, Calendar, Building2, MapPin } from 'lucide-react'

const projects = [
  { id: '1', name: 'Downtown Plaza', description: 'A large commercial plaza in the city center with 3 levels of underground parking.', status: 'Active', members: 12, start_date: '2023-01-15', progress: 45, location: 'New York, NY' },
  { id: '2', name: 'Riverside Apartments', description: 'Residential complex with 200 units facing the riverfront.', status: 'Planning', members: 4, start_date: '2024-05-01', progress: 0, location: 'Hoboken, NJ' },
  { id: '3', name: 'Tech Hub Office', description: 'Modern office space for tech startups.', status: 'On Hold', members: 8, start_date: '2023-08-10', progress: 15, location: 'Brooklyn, NY' },
  { id: '4', name: 'City Hospital Annex', description: 'Additional wing for the main city hospital.', status: 'Completed', members: 22, start_date: '2021-11-20', progress: 100, location: 'Queens, NY' },
]

export default function ProjectsList() {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'Planning': return 'bg-purple-100 text-purple-700 border-purple-200'
      case 'On Hold': return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'Completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      default: return 'bg-slate-100 text-slate-700 border-slate-200'
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Projects Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage all construction projects and their lifecycles.</p>
        </div>
        <Link href="/projects/new" className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Link>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className="pl-9 pr-4 py-2 w-full border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            />
          </div>
          <div className="flex items-center space-x-2">
            <select className="border border-slate-300 p-2 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Statuses</option>
              <option>Active</option>
              <option>Planning</option>
              <option>Completed</option>
            </select>
          </div>
        </div>
        
        <ul className="divide-y divide-slate-100">
          {projects.map((project) => (
            <li key={project.id} className="hover:bg-slate-50 transition-colors duration-150">
              <Link href={`/projects/${project.id}`} className="block p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="hidden sm:flex h-12 w-12 bg-blue-50 text-blue-600 rounded-xl items-center justify-center flex-shrink-0 border border-blue-100/50">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{project.name}</h3>
                      <div className="mt-1 flex items-center flex-wrap gap-y-1 gap-x-4 text-xs font-medium text-slate-500">
                        <span className={`px-2.5 py-0.5 rounded-full border ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
                          {project.location}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                          Started: {project.start_date}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-slate-600 line-clamp-1">{project.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex flex-col items-end flex-shrink-0 ml-4">
                    <div className="flex -space-x-2 overflow-hidden mb-3">
                      {Array.from({ length: Math.min(3, project.members) }).map((_, i) => (
                         <img key={i} className="inline-block h-6 w-6 rounded-full ring-2 ring-white" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${project.id}${i}`} alt="" />
                      ))}
                      {project.members > 3 && (
                        <div className="inline-flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-white bg-slate-100 text-[10px] font-medium text-slate-600">
                          +{project.members - 3}
                        </div>
                      )}
                    </div>
                    <div className="w-24 bg-slate-100 rounded-full h-1.5 flex overflow-hidden border border-slate-200">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${project.progress}%` }}></div>
                    </div>
                    <span className="text-xs text-slate-400 mt-1">{project.progress}% completed</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
