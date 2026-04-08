'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { HardHat, Loader2, CheckCircle } from 'lucide-react'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const supabase = createClient()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: email.split('@')[0],
            role: 'Project Manager'
          }
        }
      })
      
      if (error) {
         console.error("Supabase Signup Error:", error.message);
         throw error;
      }
      
      // Stop the redirect and just show the success screen indefinitely,
      // because the user must verify their email.
      setSuccess(true)
      
    } catch (err) {
      if (err instanceof Error) {
        if (err.message.toLowerCase().includes('rate limit')) {
          setError('Please wait a while before requesting another email, or try a different address.')
        } else {
          setError(err.message)
        }
      } else {
        setError('An unknown error occurred while creating your account.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="mx-auto h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-105 transition-transform">
           <HardHat className="text-white w-7 h-7" />
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          Create Account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Register for the TerraBuild CMS
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100">
          
          {success ? (
            <div className="text-center py-6 px-2">
              <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
              <h3 className="text-2xl font-bold text-slate-900">Please Verify Your Email</h3>
              <div className="bg-emerald-50 mt-4 p-4 rounded-xl border border-emerald-100">
                <p className="text-[15px] font-semibold text-emerald-800">
                  A confirmation email has been sent to your email address.
                </p>
                <p className="text-sm text-emerald-700 mt-2 leading-relaxed">
                  Please check your inbox (or spam folder) and click the verification link inside before logging in.
                </p>
              </div>
              
              <Link href="/login" className="mt-6 flex justify-center items-center w-full py-3 px-4 border border-blue-200 rounded-xl shadow-sm text-sm font-semibold text-blue-600 bg-white hover:bg-blue-50 transition-colors">
                Return to Login Page
              </Link>
            </div>
          ) : (
            <>
              <form className="space-y-6" onSubmit={handleSignUp}>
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
                      minLength={6}
                      className="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900 transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {error && (
                  <div className="text-red-500 text-[13px] font-medium bg-red-50 p-3 rounded-lg border border-red-100 flex items-start">
                    <span className="mr-2">❌</span> {error}
                  </div>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all duration-200"
                  >
                    {loading ? <><Loader2 className="animate-spin w-4 h-4 mr-2" /> Registering...</> : 'Sign Up'}
                  </button>
                </div>
              </form>

              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-3 bg-white text-slate-500 rounded-full border border-slate-100 text-xs">Already registered?</span>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <Link
                    href="/login"
                    className="block w-full py-2.5 px-4 border border-slate-200 rounded-lg shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors"
                  >
                    Back to Login
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
