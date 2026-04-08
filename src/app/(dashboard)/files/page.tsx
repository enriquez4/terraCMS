'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { FileText, UploadCloud, Trash2, Link as LinkIcon, FolderOutput } from 'lucide-react'
import { useRole } from '@/providers/RoleProvider'

export default function FilesPage() {
  const [files, setFiles] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [fileUrl, setFileUrl] = useState('')
  const [selectedProjectId, setSelectedProjectId] = useState('')
  const { user, can } = useRole()
  const supabase = createClient()

  useEffect(() => {
    fetchData()
  }, [user])

  async function fetchData() {
    if(!user) return
    // Fetch files based on Read Policies (RLS already restricts Workers to their own assigned projects)
    const { data: fData, error } = await supabase.from('files').select('*, projects(name), users(full_name)').order('created_at', { ascending: false })
    if (fData) setFiles(fData)
    if (error) console.error("File Read Error:", error)

    if (can('upload:file')) {
      const { data: pData } = await supabase.from('projects').select('id, name')
      if (pData) setProjects(pData)
    }
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedProjectId || !fileUrl) return alert("Select a Project and provide a File link")
    
    const { error } = await supabase.from('files').insert([{
      project_id: selectedProjectId,
      file_url: fileUrl,
      uploaded_by: user?.id
    }])

    if (!error) {
      setFileUrl('')
      fetchData()
    } else {
      alert("Upload error: " + error.message)
    }
  }

  async function handleDeleteFile(id: string) {
    if(!confirm("Permenently remove this document link?")) return
    const { error } = await supabase.from('files').delete().eq('id', id)
    if(!error) fetchData()
    else alert(error.message)
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center space-x-3 mb-8">
        <FileText className="w-10 h-10 text-emerald-600 bg-emerald-100 p-2 rounded-xl" />
        <h1 className="text-3xl font-bold text-slate-800">Field Documents & Assets</h1>
      </div>

      {can('upload:file') && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8 flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1 w-full">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-4 flex items-center">
              <UploadCloud className="w-4 h-4 mr-2 text-emerald-500" /> Log New Document Reference
            </h2>
            <form onSubmit={handleUpload} className="flex flex-col md:flex-row gap-3">
              <select required value={selectedProjectId} onChange={e=>setSelectedProjectId(e.target.value)} className="border border-slate-300 p-2 rounded-lg text-sm flex-1 bg-white">
                 <option value="">Attach to Project...</option>
                 {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <input type="url" placeholder="https://drive.google.com/..." required value={fileUrl} onChange={e=>setFileUrl(e.target.value)} className="border border-slate-300 p-2 rounded-lg text-sm flex-1" />
              <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2 rounded-lg transition">Save Document</button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {files && files.length > 0 ? (
          <div className="p-2">
            <table className="w-full text-sm text-left text-slate-600">
              <thead className="text-xs text-slate-400 uppercase bg-slate-50">
                <tr>
                  <th className="px-6 py-4">Project</th>
                  <th className="px-6 py-4">Uploaded By</th>
                  <th className="px-6 py-4">Document Link</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {files.map(file => (
                  <tr key={file.id} className="border-t border-slate-100 hover:bg-slate-50 transition">
                    <td className="px-6 py-4 font-semibold text-slate-700 flex items-center">
                      <FolderOutput className="w-4 h-4 mr-2 text-blue-400" />
                      {file.projects?.name || 'Deleted Project'}
                    </td>
                    <td className="px-6 py-4">{file.users?.full_name || 'System User'}</td>
                    <td className="px-6 py-4">
                      <a href={file.file_url} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline flex items-center">
                        <LinkIcon className="w-3 h-3 mr-1" /> View Resource
                      </a>
                    </td>
                    <td className="px-6 py-4 text-right">
                       {(can('delete:data') || user?.id === file.uploaded_by) && (
                         <button onClick={() => handleDeleteFile(file.id)} className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg transition-colors">
                           <Trash2 className="w-4 h-4" />
                         </button>
                       )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-16 text-center text-slate-500">
            <FileText className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <p className="text-lg font-medium text-slate-600">No documents logged yet</p>
            <p className="text-sm mt-1">Upload blueprints, compliance records, or field images to see them here.</p>
          </div>
        )}
      </div>
    </div>
  )
}
