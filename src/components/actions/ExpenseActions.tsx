"use client";

import { useState } from "react";
import { Edit } from "lucide-react";
import { Modal } from "../Modal";
import { DeleteButton } from "../DeleteButton";
import { updateExpense, deleteExpense } from "@/app/actions/expenses";

interface ExpenseActionsProps {
    expense: any;
    projects: any[];
}

export function ExpenseActions({ expense, projects }: ExpenseActionsProps) {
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
            <DeleteButton onDelete={async () => await deleteExpense(expense.expense_id)} itemName="this expense" />

            <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Expense">
                <form action={async (formData) => {
                    await updateExpense(formData);
                    setIsEditOpen(false);
                }}>
                    <input type="hidden" name="expense_id" value={expense.expense_id} />
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Select Project</label>
                        <select name="project_id" className="form-input" required defaultValue={expense.project?.project_id || expense.project_id}>
                            <option value="" disabled>-- Select Project --</option>
                            {projects?.map((p) => (
                                <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Expense Type</label>
                        <select name="expense_type" className="form-input" required defaultValue={expense.expense_type}>
                            <option value="" disabled>-- Select Type --</option>
                            <option value="Fuel">Fuel</option>
                            <option value="Equipment Rental">Equipment Rental</option>
                            <option value="Permit">Permit</option>
                            <option value="Transport">Transport</option>
                            <option value="Maintenance">Maintenance</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Amount (₹)</label>
                        <input type="number" name="amount" step="0.01" min="0" className="form-input" required defaultValue={expense.amount} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                        <label className="form-label">Expense Date</label>
                        <input type="date" name="expense_date" className="form-input" required defaultValue={expense.expense_date} />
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
