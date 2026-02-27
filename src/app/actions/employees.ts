"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function addEmployee(formData: FormData) {
    const supabase = await createClient();

    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    const hourly_rate = parseFloat(formData.get("hourly_rate") as string);

    const { error } = await supabase
        .from("employee")
        .insert([
            { name, role, hourly_rate }
        ]);

    if (error) {
        console.error("Error inserting employee:", error);
        throw new Error("Failed to add employee");
    }

    revalidatePath("/employees");
}
