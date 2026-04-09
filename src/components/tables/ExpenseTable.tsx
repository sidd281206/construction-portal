"use client";

import { ClientFilterSort } from "@/components/ClientFilterSort";
import { ExpenseActions } from "@/components/actions/ExpenseActions";

interface ExpenseTableProps {
    expenses: any[];
    projects: any[];
}

export function ExpenseTable({ expenses, projects }: ExpenseTableProps) {
    return (
        <ClientFilterSort
            data={expenses || []}
            searchKeys={["project.project_name", "expense_type"]}
            sortOptions={[
                { label: "Date", field: "expense_date" },
                { label: "Amount", field: "amount" }
            ]}
        >
            {(filteredExpenses) => (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Project</th>
                            <th>Expense Type</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredExpenses && filteredExpenses.length > 0 ? (
                            filteredExpenses.map((expense: any) => (
                                <tr key={expense.expense_id}>
                                    <td suppressHydrationWarning style={{ fontWeight: 500, color: "var(--primary)" }}>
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
                                    <td suppressHydrationWarning style={{ fontWeight: 600, color: '#ef4444' }}>
                                        ₹{Number(expense.amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                    <td>
                                        <ExpenseActions expense={expense} projects={projects || []} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                    No expenses found matching the criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </ClientFilterSort>
    );
}
