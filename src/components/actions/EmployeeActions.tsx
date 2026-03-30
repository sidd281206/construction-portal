"use client";

import { useState } from "react";
import { Edit } from "lucide-react";
import { Modal } from "../Modal";
import { DeleteButton } from "../DeleteButton";
import { updateEmployee, deleteEmployee } from "@/app/actions/employees";

interface EmployeeActionsProps {
    employee: any;
}

export function EmployeeActions({ employee }: EmployeeActionsProps) {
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
            <DeleteButton onDelete={async () => await deleteEmployee(employee.employee_id)} itemName={employee.name} />

            <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Employee">
                <form action={async (formData) => {
                    await updateEmployee(formData);
                    setIsEditOpen(false);
                }}>
                    <input type="hidden" name="employee_id" value={employee.employee_id} />
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Employee Name</label>
                        <input type="text" name="name" className="form-input" required defaultValue={employee.name} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Role</label>
                        <select name="role" className="form-input" required defaultValue={employee.role}>
                            <option value="Engineer">Engineer</option>
                            <option value="Supervisor">Supervisor</option>
                            <option value="Laborer">Laborer</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                        <label className="form-label">Hourly Rate (₹)</label>
                        <input type="number" name="hourly_rate" step="0.01" min="0" className="form-input" required defaultValue={employee.hourly_rate} />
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
