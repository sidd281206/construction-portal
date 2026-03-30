"use client";

import { useState } from "react";
import { Edit } from "lucide-react";
import { Modal } from "../Modal";
import { DeleteButton } from "../DeleteButton";
import { updateMaterialUsage, deleteMaterialUsage } from "@/app/actions/materials";

interface MaterialActionsProps {
    usageLog: any;
    projects: any[];
    materials: any[];
}

export function MaterialActions({ usageLog, projects, materials }: MaterialActionsProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);

    return (
        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <button
                onClick={() => setIsEditOpen(true)}
                style={{
                    background: "none", border: "none", cursor: "pointer",
                    color: "#3b82f6", display: "inline-flex", alignItems: "center",
                    justifyContent: "center", padding: "0.25rem"
                }}
                title="Edit"
            >
                <Edit size={18} />
            </button>
            <DeleteButton onDelete={async () => await deleteMaterialUsage(usageLog.usage_id)} itemName="this material usage log" />

            <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Material Usage">
                <form action={async (formData) => {
                    await updateMaterialUsage(formData);
                    setIsEditOpen(false);
                }}>
                    <input type="hidden" name="usage_id" value={usageLog.usage_id} />
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Select Project</label>
                        <select name="project_id" className="form-input" required defaultValue={usageLog.project?.project_id || usageLog.project_id}>
                            <option value="" disabled>-- Select Project --</option>
                            {projects?.map((p) => (
                                <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Select Material</label>
                        <select name="material_id" className="form-input" required defaultValue={usageLog.material?.material_id || usageLog.material_id}>
                            <option value="" disabled>-- Select Material --</option>
                            {materials?.map((m) => (
                                <option key={m.material_id} value={m.material_id}>{m.material_name} (₹{m.unit_cost}/unit)</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Quantity Used</label>
                        <input type="number" name="quantity_used" step="0.01" min="0" className="form-input" required defaultValue={usageLog.quantity_used} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                        <label className="form-label">Usage Date</label>
                        <input type="date" name="usage_date" className="form-input" required defaultValue={usageLog.usage_date} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
                        <button type="button" onClick={() => setIsEditOpen(false)} className="btn btn-secondary">Cancel</button>
                        <button type="submit" className="btn">Save Changes</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
