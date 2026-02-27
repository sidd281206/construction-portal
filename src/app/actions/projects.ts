"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function addProject(formData: FormData) {
    const supabase = await createClient();

    const project_name = formData.get("project_name") as string;
    const location = formData.get("location") as string;
    const start_date = formData.get("start_date") as string;
    const end_date = formData.get("end_date") as string;
    const budget = parseFloat(formData.get("budget") as string);
    const status = formData.get("status") as string;

    const { error } = await supabase
        .from("project")
        .insert([
            { project_name, location, start_date, end_date, budget, status }
        ]);

    if (error) {
        console.error("Error inserting project:", error);
        throw new Error("Failed to add project");
    }

    revalidatePath("/projects");
}
