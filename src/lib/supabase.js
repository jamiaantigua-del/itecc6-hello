import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bhrjhvjxpoowruyrsiyr.supabase.co'
const supabaseKey = 'sb_publishable_jUTWxTr_ASoPmx8aZTQ6OQ_9c2fltQg'

export const supabase = createClient(supabaseUrl, supabaseKey) 
