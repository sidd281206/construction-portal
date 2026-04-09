"use client";

import { ClientFilterSort } from "@/components/ClientFilterSort";
import { EmployeeActions } from "@/components/actions/EmployeeActions";

interface EmployeeTableProps {
    employees: any[];
}

export function EmployeeTable({ employees }: EmployeeTableProps) {
    return (
        <ClientFilterSort
            data={employees || []}
            searchKeys={["name", "role"]}
            sortOptions={[
                { label: "Recently Added", field: "employee_id" },
                { label: "Name", field: "name" },
                { label: "Hourly Rate", field: "hourly_rate" }
            ]}
        >
            {(filteredEmployees) => (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Employee Name</th>
                            <th>Role</th>
                            <th>Hourly Rate</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredEmployees && filteredEmployees.length > 0 ? (
                            filteredEmployees.map((employee: any) => (
                                <tr key={employee.employee_id}>
                                    <td style={{ fontWeight: 500, color: "var(--primary)" }}>{employee.name}</td>
                                    <td>
                                        <span style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            padding: "0.25rem 0.75rem",
                                            backgroundColor: "#f1f5f9",
                                            border: "1px solid #e2e8f0",
                                            borderRadius: "0.25rem",
                                            fontSize: "0.75rem",
                                            fontWeight: 600,
                                            color: "#475569"
                                        }}>
                                            {employee.role}
                                        </span>
                                    </td>
                                    <td suppressHydrationWarning>₹{Number(employee.hourly_rate).toLocaleString('en-IN', { minimumFractionDigits: 2 })}/hr</td>
                                    <td>
                                        <EmployeeActions employee={employee} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                    No employees found matching the criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </ClientFilterSort>
    );
}
