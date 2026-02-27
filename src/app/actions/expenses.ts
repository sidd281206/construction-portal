"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function addExpense(formData: FormData) {
    const supabase = await createClient();

    const project_id = parseInt(formData.get("project_id") as string, 10);
    const expense_type = formData.get("expense_type") as string;
    const amount = parseFloat(formData.get("amount") as string);
    const expense_date = formData.get("expense_date") as string;

    const { error } = await supabase
        .from("expenses")
        .insert([
            { project_id, expense_type, amount, expense_date }
        ]);

    if (error) {
        console.error("Error inserting expense:", error);
        throw new Error("Failed to add expense");
    }

    revalidatePath("/expenses");
}
