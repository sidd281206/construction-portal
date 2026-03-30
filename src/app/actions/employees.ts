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

export async function updateEmployee(formData: FormData) {
    const supabase = await createClient();

    const employee_id = parseInt(formData.get("employee_id") as string, 10);
    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    const hourly_rate = parseFloat(formData.get("hourly_rate") as string);

    const { error } = await supabase
        .from("employee")
        .update({ name, role, hourly_rate })
        .eq("employee_id", employee_id);

    if (error) {
        console.error("Error updating employee:", error);
        throw new Error("Failed to update employee");
    }

    revalidatePath("/employees");
}

export async function deleteEmployee(employee_id: number) {
    const supabase = await createClient();

    const { error } = await supabase
        .from("employee")
        .delete()
        .eq("employee_id", employee_id);

    if (error) {
        console.error("Error deleting employee:", error);
        throw new Error("Failed to delete employee");
    }

    revalidatePath("/employees");
}
