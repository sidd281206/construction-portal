import { createClient } from "@/utils/supabase/server";
import { Users, Plus } from "lucide-react";
import { addEmployee } from "../actions/employees";
import { EmployeeTable } from "@/components/tables/EmployeeTable";

export default async function EmployeesPage() {
    const supabase = await createClient();

    // Fetch existing employees
    const { data: employees, error } = await supabase
        .from("employee")
        .select("*")
        .order("employee_id", { ascending: false })
        .limit(500);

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
                <div className="table-container" style={{ padding: "1rem" }}>
                    <EmployeeTable employees={employees || []} />
                </div>
            </div>
        </div>
    );
}
