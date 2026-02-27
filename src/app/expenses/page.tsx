import { createClient } from "@/utils/supabase/server";
import { ReceiptIndianRupee, Plus } from "lucide-react";
import { addExpense } from "../actions/expenses";

export default async function ExpensesPage() {
    const supabase = await createClient();

    // Fetch required data for dropdowns and tables
    const [{ data: projects }, { data: expenses }] = await Promise.all([
        supabase.from("project").select("project_id, project_name").order("project_name"),
        supabase.from("expenses")
            .select(`
        expense_id,
        expense_type,
        amount,
        expense_date,
        project ( project_name )
      `)
            .order("expense_date", { ascending: false })
            .limit(50)
    ]);

    return (
        <div className="page-container">
            <h1 className="page-title">
                <ReceiptIndianRupee /> Project Expenses
            </h1>

            <div className="card">
                <h2 className="card-title">Record Expense</h2>
                <form action={addExpense}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="project_id" className="form-label">Select Project</label>
                            <select id="project_id" name="project_id" className="form-input" required defaultValue="">
                                <option value="" disabled>-- Select Project --</option>
                                {projects?.map((p) => (
                                    <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="expense_type" className="form-label">Expense Type</label>
                            <select id="expense_type" name="expense_type" className="form-input" required defaultValue="">
                                <option value="" disabled>-- Select Type --</option>
                                <option value="Fuel">Fuel</option>
                                <option value="Equipment Rental">Equipment Rental</option>
                                <option value="Permit">Permit</option>
                                <option value="Transport">Transport</option>
                                <option value="Maintenance">Maintenance</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="amount" className="form-label">Amount (₹)</label>
                            <input type="number" id="amount" name="amount" step="0.01" min="0" className="form-input" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="expense_date" className="form-label">Expense Date</label>
                            <input
                                type="date"
                                id="expense_date"
                                name="expense_date"
                                className="form-input"
                                required
                                defaultValue={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                    </div>

                    <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
                        <button type="submit" className="btn">
                            <Plus size={16} /> Add Expense
                        </button>
                    </div>
                </form>
            </div>

            <div className="card">
                <h2 className="card-title">Recent Expenses</h2>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Project</th>
                                <th>Expense Type</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses && expenses.length > 0 ? (
                                expenses.map((expense: any) => (
                                    <tr key={expense.expense_id}>
                                        <td style={{ fontWeight: 500, color: "var(--primary)" }}>
                                            {new Date(expense.expense_date).toLocaleDateString()}
                                        </td>
                                        <td>{expense.project?.project_name}</td>
                                        <td>
                                            <span style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                padding: "0.25rem 0.75rem",
                                                backgroundColor: "#fff7ed",
                                                border: "1px solid #ffedd5",
                                                borderRadius: "0.25rem",
                                                fontSize: "0.75rem",
                                                fontWeight: 600,
                                                color: "#ea580c"
                                            }}>
                                                {expense.expense_type}
                                            </span>
                                        </td>
                                        <td style={{ fontWeight: 600, color: '#ef4444' }}>
                                            ₹{Number(expense.amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                        No expenses found. Add an expense to see it listed here.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
