'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default Leaflet icon in Next.js
const customIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

const initialProjects = [
  { id: '1', name: 'Downtown Plaza', status: 'Active', lat: 40.7128, lng: -74.0060, progress: 45 },
  { id: '2', name: 'Riverside Apartments', status: 'Planning', lat: 40.7328, lng: -73.9960, progress: 0 },
  { id: '3', name: 'Tech Hub Office', status: 'On Hold', lat: 40.7580, lng: -73.9855, progress: 15 },
]

function MapEvents({ onLocationClick }: { onLocationClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onLocationClick(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

export default function ProjectMap() {
  const [mounted, setMounted] = useState(false)
  const [projects] = useState(initialProjects)
  const [newLocation, setNewLocation] = useState<{lat: number, lng: number} | null>(null)

  useEffect(() => {
    const isMounted = true;
    if (isMounted) {
      setTimeout(() => setMounted(true), 0);
    }
  }, [])

  if (!mounted) return <div className="w-full h-full bg-slate-100 animate-pulse rounded-xl flex items-center justify-center text-slate-400">Loading Map...</div>

  return (
    <div className="w-full h-full relative rounded-xl overflow-hidden shadow-sm shadow-slate-200/50 border border-slate-200 z-0">
      <MapContainer 
        center={[40.730610, -73.935242]} 
        zoom={12} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {projects.map((project) => (
          <Marker 
            key={project.id} 
            position={[project.lat, project.lng]}
            icon={customIcon}
          >
            <Popup className="rounded-xl overflow-hidden border-0 p-0 shadow-lg" closeButton={false}>
              <div className="p-3 w-56">
                <h3 className="font-bold text-slate-900 text-[15px]">{project.name}</h3>
                <p className="text-xs text-slate-500 mt-1 mb-3">Status: <span className="font-semibold text-blue-600">{project.status}</span></p>
                <div className="w-full bg-slate-100 rounded-full h-2 mt-2 border border-slate-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${project.progress}%` }}></div>
                </div>
                <p className="text-[11px] text-right mt-1.5 text-slate-500 font-medium">{project.progress}% complete</p>
                <a href={`/projects/${project.id}`} className="mt-4 block text-center text-[13px] font-medium bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
                  View Full Details
                </a>
              </div>
            </Popup>
          </Marker>
        ))}

        {newLocation && (
          <Marker position={[newLocation.lat, newLocation.lng]} icon={customIcon}>
             <Popup closeButton={false}>
               <div className="text-center p-2 w-48">
                 <h3 className="font-semibold text-slate-900 mb-1 text-sm">New Location</h3>
                 <p className="text-[11px] text-slate-500 mb-3 bg-slate-50 py-1 rounded border border-slate-100">{newLocation.lat.toFixed(4)}, {newLocation.lng.toFixed(4)}</p>
                 <a href={`/projects/new?lat=${newLocation.lat}&lng=${newLocation.lng}`} className="bg-blue-600 block text-white text-[13px] font-medium px-3 py-2 rounded-lg hover:bg-blue-700 w-full transition-colors">
                   Create Project Here
                 </a>
               </div>
             </Popup>
          </Marker>
        )}

        <MapEvents onLocationClick={(lat, lng) => setNewLocation({lat, lng})} />
      </MapContainer>
      
      {/* Map Overlay Controls */}
      <div className="absolute top-4 right-4 z-[400] bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-200/50 min-w-[200px]">
         <h4 className="text-[11px] font-bold text-slate-400 mb-3 uppercase tracking-widest">Map Layers</h4>
         <div className="space-y-3">
           <label className="flex items-center space-x-3 cursor-pointer group">
             <div className="relative flex items-center justify-center">
               <input type="checkbox" defaultChecked className="peer rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer transition-all" />
             </div>
             <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">Active Projects</span>
           </label>
           <label className="flex items-center space-x-3 cursor-pointer group">
             <div className="relative flex items-center justify-center">
               <input type="checkbox" defaultChecked className="peer rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer transition-all" />
             </div>
             <span className="text-sm font-medium text-slate-700 group-hover:text-emerald-600 transition-colors">Planned Zones</span>
           </label>
           <label className="flex items-center space-x-3 cursor-pointer group">
             <div className="relative flex items-center justify-center">
               <input type="checkbox" className="peer rounded border-slate-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer transition-all" />
             </div>
             <span className="text-sm font-medium text-slate-700 group-hover:text-amber-600 transition-colors">Equipment Hubs</span>
           </label>
         </div>
         <div className="mt-4 pt-3 border-t border-slate-100">
           <p className="text-[11px] text-slate-500 leading-relaxed"><strong className="font-semibold text-slate-700">Tip:</strong> Click anywhere on the map to set coordinates for a new project.</p>
         </div>
      </div>
    </div>
  )
}
