'use client'

import dynamic from 'next/dynamic'
import { MapPin } from 'lucide-react'

// Dynamically import the map component with SSR disabled
const ProjectMap = dynamic(() => import('@/components/map/ProjectMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-slate-100/50 animate-pulse rounded-xl border border-slate-200 flex items-center justify-center flex-col text-slate-500 shadow-inner">
      <MapPin className="w-10 h-10 mb-3 animate-[bounce_2s_infinite] text-blue-500 opacity-80" />
      <p className="font-medium text-sm tracking-wide">Initializing GIS Map Workspace...</p>
    </div>
  )
})

export default function MapPage() {
  return (
    <div className="h-[calc(100vh-8rem)] min-h-[600px] flex flex-col space-y-4">
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">GIS Map Explorer</h1>
          <p className="text-sm text-slate-500 mt-1">Interactive territorial view of all construction sites, planned zones, and equipment.</p>
        </div>
        <div className="hidden sm:block text-sm text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
          <strong>Lat:</strong> 40.7128 | <strong>Lng:</strong> -74.0060
        </div>
      </div>
      
      <div className="flex-1 w-full relative z-0">
        <ProjectMap />
      </div>
    </div>
  )
}
