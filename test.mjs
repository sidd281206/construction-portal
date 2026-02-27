import { createClient } from "@supabase/supabase-js";
import 'dotenv/config';

const supabaseUrl = "https://ddrekkuzfpfdwcnjcuqm.supabase.co";
const supabaseKey = "sb_publishable_hBE3A_gT3hvlNfGPZFJpcQ_luXarJKy";
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
    const { data, error } = await supabase.from("projects").select("*").limit(1);
    console.log("Data:", data);
    console.log("Error:", error);
}

test();
