import Link from 'next/link'
import { HardHat, Compass, Users, ArrowRight, ShieldCheck } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-2">
           <div className="bg-blue-600 p-2 rounded-lg text-white">
             <HardHat className="w-5 h-5" />
           </div>
           <span className="font-bold text-xl text-slate-800 tracking-tight">TerraBuild CMS</span>
        </div>
        <nav className="flex items-center space-x-4">
          <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Sign In</Link>
          <Link href="/login" className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20">Get Started</Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-6 py-24 md:py-32 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-8">
            <ShieldCheck className="w-4 h-4 mr-1.5" />
            Enterprise-Grade Management
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight">
            Build smarter with <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">TerraBuild CMS.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Unify your construction project tracking, execute seamless GIS mapping, and synchronize your workforce in a single, scalable suite.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/login" className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center">
              Enter Dashboard <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Features Grids */}
        <section className="bg-white border-y border-slate-200 py-24 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center md:text-left flex flex-col items-center md:items-start group">
               <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Compass className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">GIS Mapping</h3>
               <p className="text-slate-500 leading-relaxed text-sm">Visually track project zones, active areas, and equipment placements using our integrated interactive maps.</p>
            </div>
            
            <div className="text-center md:text-left flex flex-col items-center md:items-start group">
               <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <HardHat className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Project Tracking</h3>
               <p className="text-slate-500 leading-relaxed text-sm">Manage tasks, timelines, milestones, and construction lifecycles dynamically from start to finish.</p>
            </div>

            <div className="text-center md:text-left flex flex-col items-center md:items-start group">
               <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Workforce Control</h3>
               <p className="text-slate-500 leading-relaxed text-sm">Oversee all members natively with real-time assignment algorithms and precise role-based access logic.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-10 px-6 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} TerraBuild CMS. All rights reserved.</p>
      </footer>
    </div>
  )
}
