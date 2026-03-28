import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// Try every likely table name variation
const tableNames = [
    'project', 'Project', 'PROJECT',
    'projects', 'Projects', 'PROJECTS',
    'employee', 'Employee',
    'employees', 'Employees',
];

async function main() {
    for (const name of tableNames) {
        const { data, error } = await supabase.from(name).select('count').limit(1);
        if (!error) {
            console.log(`✅ Table found: "${name}"`);
        } else {
            console.log(`❌ "${name}": ${error.code} - ${error.message}`);
        }
    }
}

main();
