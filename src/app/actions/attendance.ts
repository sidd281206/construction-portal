"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function recordAttendance(formData: FormData) {
    const supabase = await createClient();

    const project_id = parseInt(formData.get("project_id") as string, 10);
    const employee_id = parseInt(formData.get("employee_id") as string, 10);
    const date = formData.get("date") as string;
    const hours_worked = parseFloat(formData.get("hours_worked") as string);

    const { error } = await supabase
        .from("attendance")
        .insert([
            { project_id, employee_id, date, hours_worked }
        ]);

    if (error) {
        console.error("Error inserting attendance:", error);
        throw new Error("Failed to record attendance");
    }

    revalidatePath("/", "layout");
}

export async function updateAttendance(formData: FormData) {
    const supabase = await createClient();

    const record_id = parseInt(formData.get("record_id") as string, 10);
    const project_id = parseInt(formData.get("project_id") as string, 10);
    const employee_id = parseInt(formData.get("employee_id") as string, 10);
    const date = formData.get("date") as string;
    const hours_worked = parseFloat(formData.get("hours_worked") as string);

    const { error } = await supabase
        .from("attendance")
        .update({ project_id, employee_id, date, hours_worked })
        .eq("attendance_id", record_id);

    if (error) {
        console.error("Error updating attendance:", error);
        throw new Error("Failed to update attendance");
    }

    revalidatePath("/", "layout");
}

export async function deleteAttendance(record_id: number) {
    const supabase = await createClient();

    const { error } = await supabase
        .from("attendance")
        .delete()
        .eq("attendance_id", record_id);

    if (error) {
        console.error("Error deleting attendance:", error);
        throw new Error("Failed to delete attendance");
    }

    revalidatePath("/", "layout");
}
