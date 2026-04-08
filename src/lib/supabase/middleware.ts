import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })
  const { pathname } = request.nextUrl
  
  const publicRoutes = ['/', '/login', '/signup']
  const isPublicPath = publicRoutes.includes(pathname)

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  if (!user && !isPublicPath) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // Role Based Route Protection
  if (user) {
    try {
      const { data: userData } = await supabase.from('users').select('role').eq('id', user.id).single()
      const role = userData?.role || 'worker'

      // Protect /admin
      if (pathname.startsWith('/admin') && role !== 'admin') {
        const url = request.nextUrl.clone()
        url.pathname = '/dashboard' // Fallback access denied route
        return NextResponse.redirect(url)
      }

      // Protect /projects
      if (pathname.startsWith('/projects') && !['admin', 'project_manager'].includes(role)) {
        const url = request.nextUrl.clone()
        url.pathname = '/tasks' // Fallback
        return NextResponse.redirect(url)
      }

      // Protect /map
      if (pathname.startsWith('/map') && !['admin', 'project_manager', 'engineer'].includes(role)) {
        const url = request.nextUrl.clone()
        url.pathname = '/tasks'
        return NextResponse.redirect(url)
      }

      // Auto-redirect from public roots like / or /login to designated dashboards
      if (isPublicPath) {
        const url = request.nextUrl.clone()
        if (role === 'admin') url.pathname = '/admin'
        else if (role === 'project_manager') url.pathname = '/projects'
        else if (role === 'engineer') url.pathname = '/map'
        else url.pathname = '/tasks'
        return NextResponse.redirect(url)
      }
    } catch(err) {
      console.error("Middleware RBAC Read Error", err)
    }
  }

  return supabaseResponse
}
