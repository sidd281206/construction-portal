import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'fs';
dotenv.config({ path: '.env.local' });

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY);

async function main() {
    const { data } = await supabase.from('employee').select('*').order('employee_id', { ascending: false }).limit(5);
    fs.writeFileSync('db_test_output.json', JSON.stringify(data, null, 2));
}

main();
