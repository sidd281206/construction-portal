import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
    console.log("Fetching employees...");
    const { data: employees, error: e1 } = await supabase.from('employee').select('*');
    if (e1) console.error("Employee error:", e1);
    else console.log("Employees:", JSON.stringify(employees, null, 2));

    console.log("Fetching attendance...");
    const { data: attendance, error: e2 } = await supabase.from('attendance').select('*').limit(2);
    if (e2) console.error("Attendance error:", e2);
    else console.log("Attendance sample:", JSON.stringify(attendance, null, 2));
}

main();
