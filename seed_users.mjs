import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mfdistbdlddxecfdgsxx.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_A0cNmOJYaIv1U_VovI8M_g_o7oLkCZl'
const supabase = createClient(supabaseUrl, supabaseAnonKey)

const testAccounts = [
  { email: 'admin@terrabuild.com', password: 'Admin123!', role: 'admin' },
  { email: 'manager@terrabuild.com', password: 'Manager123!', role: 'project_manager' },
  { email: 'engineer@terrabuild.com', password: 'Engineer123!', role: 'engineer' },
  { email: 'worker@terrabuild.com', password: 'Worker123!', role: 'worker' }
]

async function seed() {
  console.log("Starting RBAC Account Seed process...")
  for (const account of testAccounts) {
    console.log(`Checking/Creating ${account.role} account (${account.email})...`)
    
    // We attempt to sign up the user. 
    // If they already exist, Supabase returns an error, which is fine.
    const { data, error } = await supabase.auth.signUp({
      email: account.email,
      password: account.password,
      options: {
        data: {
          role: account.role,
          full_name: account.role.toUpperCase() + ' TESTER'
        }
      }
    })

    if (error) {
      if (error.message.includes('already registered')) {
        console.log(`-> ${account.email} already exists. Skipping.`)
      } else {
        console.error(`-> Error creating ${account.email}:`, error.message)
      }
    } else {
      console.log(`-> SUCCESS: ${account.email} created.`)
    }
  }
  
  console.log("\nFinished. NOTE: If email confirmations are enabled in your Supabase Auth settings, these exact users must STILL click their email links before they can log in successfully.")
}

seed()
