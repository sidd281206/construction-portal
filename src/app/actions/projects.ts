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

    revalidatePath("/", "layout");
}

export async function updateProject(formData: FormData) {
    const supabase = await createClient();

    const project_id = parseInt(formData.get("project_id") as string, 10);
    const project_name = formData.get("project_name") as string;
    const location = formData.get("location") as string;
    const start_date = formData.get("start_date") as string;
    const end_date = formData.get("end_date") as string;
    const budget = parseFloat(formData.get("budget") as string);
    const status = formData.get("status") as string;

    const { error } = await supabase
        .from("project")
        .update({ project_name, location, start_date, end_date, budget, status })
        .eq("project_id", project_id);

    if (error) {
        console.error("Error updating project:", error);
        throw new Error("Failed to update project");
    }

    revalidatePath("/", "layout");
}

export async function deleteProject(project_id: number) {
    const supabase = await createClient();

    // Manually cascade delete dependent records to prevent foreign key constraint violations
    await supabase.from("attendance").delete().eq("project_id", project_id);
    await supabase.from("material_usage").delete().eq("project_id", project_id);
    await supabase.from("expenses").delete().eq("project_id", project_id);

    const { error } = await supabase
        .from("project")
        .delete()
        .eq("project_id", project_id);

    if (error) {
        console.error("Error deleting project:", error);
        throw new Error("Failed to delete project");
    }

    revalidatePath("/", "layout");
}
