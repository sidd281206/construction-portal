import { createClient } from "@/utils/supabase/server";
import { Users, Plus } from "lucide-react";
import { addEmployee } from "../actions/employees";

export default async function EmployeesPage() {
    const supabase = await createClient();

    // Fetch existing employees
    const { data: employees, error } = await supabase
        .from("employee")
        .select("*")
        .order("employee_id", { ascending: false });

    if (error) {
        console.error("Error fetching employees:", error);
    }

    return (
        <div className="page-container">
            <h1 className="page-title">
                <Users /> Employees
            </h1>

            <div className="card">
                <h2 className="card-title">Add New Employee</h2>
                <form action={addEmployee}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">Employee Name</label>
                            <input type="text" id="name" name="name" className="form-input" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="role" className="form-label">Role</label>
                            <select id="role" name="role" className="form-input" required defaultValue="Laborer">
                                <option value="Engineer">Engineer</option>
                                <option value="Supervisor">Supervisor</option>
                                <option value="Laborer">Laborer</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="hourly_rate" className="form-label">Hourly Rate (₹)</label>
                            <input type="number" id="hourly_rate" name="hourly_rate" step="0.01" min="0" className="form-input" required />
                        </div>
                    </div>

                    <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
                        <button type="submit" className="btn">
                            <Plus size={16} /> Add Employee
                        </button>
                    </div>
                </form>
            </div>

            <div className="card">
                <h2 className="card-title">Employee Directory</h2>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Employee Name</th>
                                <th>Role</th>
                                <th>Hourly Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees && employees.length > 0 ? (
                                employees.map((employee) => (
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
                                        <td>₹{Number(employee.hourly_rate).toLocaleString('en-IN', { minimumFractionDigits: 2 })}/hr</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                        No employees found. Add an employee to see them listed here.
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
