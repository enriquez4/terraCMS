import { HardHat, MapPin, CheckCircle, Clock } from 'lucide-react'
import { DashboardCharts } from '@/components/dashboard/DashboardCharts'

export default async function DashboardPage() {
  const stats = [
    { name: 'Active Projects', value: '12', icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Completed Tasks', value: '148', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { name: 'Total Workers', value: '45', icon: HardHat, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { name: 'Pending Reviews', value: '6', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-sm font-medium text-slate-700 rounded-lg shadow-sm hover:bg-slate-50 transition-colors">
            Filter
          </button>
          <button className="px-4 py-2 bg-blue-600 border border-transparent text-white text-sm font-medium rounded-lg shadow-sm hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm shadow-slate-200/50 border border-slate-100 p-6 flex items-center space-x-4 hover:shadow-md transition-shadow">
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.name}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Project Progress</h2>
            <select className="text-sm border-slate-200 rounded-md text-slate-600 bg-slate-50 py-1.5 pl-3 pr-8 focus:ring-blue-500 focus:border-blue-500">
              <option>Last 6 months</option>
              <option>This year</option>
            </select>
          </div>
          <DashboardCharts />
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h2>
          <div className="space-y-6">
             {[
               { title: 'Foundation poured at Downtown Plaza', time: '2 hours ago', role: 'Engineer' },
               { title: 'Safety permit conditionally approved', time: '5 hours ago', role: 'Admin' },
               { title: 'New materials delivered to site B', time: '1 day ago', role: 'Manager' },
               { title: 'Excavation completed for phase 1', time: '2 days ago', role: 'Worker' },
               { title: 'Quality inspection passed', time: '3 days ago', role: 'Engineer' },
             ].map((activity, i) => (
                <div key={i} className="flex relative">
                  {i !== 4 && <div className="absolute top-4 left-[11px] w-[2px] h-full bg-slate-100"></div>}
                  <div className="w-6 h-6 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center flex-shrink-0 mt-1 z-10 shadow-sm">
                     <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-slate-800">{activity.title}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-slate-500">{activity.time}</p>
                      <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{activity.role}</span>
                    </div>
                  </div>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  )
}
