import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mfdistbdlddxecfdgsxx.supabase.co'
const supabaseAnonKey = 'sb_publishable_A0cNmOJYaIv1U_VovI8M_g_o7oLkCZl'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function fetchUsers() {
  const { data, error } = await supabase.from('users').select('*')
  
  if (error) {
    console.error("Error fetching users:", error.message)
    console.log("This usually means the database migration hasn't been applied yet, or RLS is blocking access.")
  } else {
    console.log("Users in the system:", data)
  }
}

fetchUsers()
