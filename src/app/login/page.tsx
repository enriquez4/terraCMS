'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { HardHat, Loader2, Mail } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  
  const [resendLoading, setResendLoading] = useState(false)
  const [resendSuccess, setResendSuccess] = useState(false)

  const router = useRouter()
  const supabase = createClient()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResendSuccess(false)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      
      if (error) {
        console.error("Supabase Login Error:", error.message);
        throw error;
      }
      
      const { data: userData } = await supabase.from('users').select('role').eq('id', data.user.id).single()
      const role = userData?.role || 'worker'
      
      if (role === 'admin') router.push('/admin')
      else if (role === 'project_manager') router.push('/projects')
      else if (role === 'engineer') router.push('/map')
      else router.push('/tasks')
      
      router.refresh()
    } catch (err) {
      if (err instanceof Error) {
        if (err.message.toLowerCase().includes('email not confirmed')) {
          setError("Please check your email and confirm your account before logging in.")
        } else if (err.message.toLowerCase().includes('rate limit')) {
          setError('Too many attempts. Please wait a while before trying again.')
        } else {
          setError(err.message)
        }
      } else {
        setError('An unknown error occurred during login.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setResendLoading(true)
    setError(null)
    setResendSuccess(false)
    
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      })
      if (error) throw error
      setResendSuccess(true)
    } catch (err) {
      if (err instanceof Error) {
        if (err.message.toLowerCase().includes('rate limit')) {
          setError('Too many emails sent. Please check your spam folder or wait an hour before requesting another.')
        } else {
          setError(err.message)
        }
      }
    } finally {
      setResendLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="mx-auto h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-105 transition-transform">
           <HardHat className="text-white w-7 h-7" />
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          Sign In
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Access your TerraBuild CMS dashboard
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100">
          <form className="space-y-6" onSubmit={handleAuth}>
            <div>
              <label className="block text-sm font-medium text-slate-700">Email address</label>
              <div className="mt-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900 transition-colors"
                  placeholder="admin@terrabuild.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <div className="mt-1">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900 transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-[13px] font-medium bg-red-50 p-4 rounded-lg border border-red-100 flex flex-col items-start shadow-sm">
                <div className="flex items-start">
                  <span className="mr-2">❌</span> {error}
                </div>
                {error.includes('confirm your account') && (
                  <button 
                    type="button"
                    onClick={handleResend}
                    disabled={resendLoading}
                    className="mt-3 ml-6 text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded disabled:opacity-50 transition-all flex items-center shadow-md shadow-red-500/20"
                  >
                    {resendLoading ? <Loader2 className="animate-spin w-3 h-3 mr-1.5" /> : null}
                    {resendLoading ? 'Sending...' : 'Resend confirmation email'}
                  </button>
                )}
              </div>
            )}
            
            {resendSuccess && (
              <div className="text-emerald-700 text-[13px] font-medium bg-emerald-50 p-4 rounded-lg border border-emerald-100 flex items-center shadow-sm">
                <Mail className="w-4 h-4 mr-2 flex-shrink-0" /> Confirmation email sent to {email}. Check your inbox or spam folder.
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all duration-200"
              >
                {loading ? <><Loader2 className="animate-spin w-4 h-4 mr-2" /> Signing in...</> : 'Sign In'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-slate-500 rounded-full border border-slate-100 text-xs">Don't have an account?</span>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <Link
                href="/signup"
                className="block w-full py-2.5 px-4 border border-blue-200 rounded-lg shadow-sm text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                Create a new account -&gt;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
