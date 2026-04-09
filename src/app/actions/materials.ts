"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function addMaterial(formData: FormData) {
    const supabase = await createClient();

    const material_name = formData.get("material_name") as string;
    const unit_cost = parseFloat(formData.get("unit_cost") as string);

    const { error } = await supabase
        .from("material")
        .insert([
            { material_name, unit_cost }
        ]);

    if (error) {
        console.error("Error inserting material:", error);
        throw new Error("Failed to add material catalog item");
    }

    revalidatePath("/", "layout");
}

export async function recordMaterialUsage(formData: FormData) {
    const supabase = await createClient();

    const project_id = parseInt(formData.get("project_id") as string, 10);
    const material_id = parseInt(formData.get("material_id") as string, 10);
    const quantity_used = parseFloat(formData.get("quantity_used") as string);
    const usage_date = formData.get("usage_date") as string;

    const { error } = await supabase
        .from("material_usage")
        .insert([
            { project_id, material_id, quantity_used, usage_date }
        ]);

    if (error) {
        console.error("Error inserting material usage:", error);
        throw new Error("Failed to record material usage");
    }

    revalidatePath("/", "layout");
}

export async function updateMaterialUsage(formData: FormData) {
    const supabase = await createClient();

    const usage_id = parseInt(formData.get("usage_id") as string, 10);
    const project_id = parseInt(formData.get("project_id") as string, 10);
    const material_id = parseInt(formData.get("material_id") as string, 10);
    const quantity_used = parseFloat(formData.get("quantity_used") as string);
    const usage_date = formData.get("usage_date") as string;

    const { error } = await supabase
        .from("material_usage")
        .update({ project_id, material_id, quantity_used, usage_date })
        .eq("usage_id", usage_id);

    if (error) {
        console.error("Error updating material usage:", error);
        throw new Error("Failed to update material usage");
    }

    revalidatePath("/", "layout");
}

export async function deleteMaterialUsage(usage_id: number) {
    const supabase = await createClient();

    const { error } = await supabase
        .from("material_usage")
        .delete()
        .eq("usage_id", usage_id);

    if (error) {
        console.error("Error deleting material usage:", error);
        throw new Error("Failed to delete material usage");
    }

    revalidatePath("/", "layout");
}
