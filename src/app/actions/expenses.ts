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

    revalidatePath("/", "layout");
}

export async function updateExpense(formData: FormData) {
    const supabase = await createClient();

    const expense_id = parseInt(formData.get("expense_id") as string, 10);
    const project_id = parseInt(formData.get("project_id") as string, 10);
    const expense_type = formData.get("expense_type") as string;
    const amount = parseFloat(formData.get("amount") as string);
    const expense_date = formData.get("expense_date") as string;

    const { error } = await supabase
        .from("expenses")
        .update({ project_id, expense_type, amount, expense_date })
        .eq("expense_id", expense_id);

    if (error) {
        console.error("Error updating expense:", error);
        throw new Error("Failed to update expense");
    }

    revalidatePath("/", "layout");
}

export async function deleteExpense(expense_id: number) {
    const supabase = await createClient();

    const { error } = await supabase
        .from("expenses")
        .delete()
        .eq("expense_id", expense_id);

    if (error) {
        console.error("Error deleting expense:", error);
        throw new Error("Failed to delete expense");
    }

    revalidatePath("/", "layout");
}
