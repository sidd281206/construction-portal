import { createClient } from "@/utils/supabase/server";
import { CalendarClock, Plus } from "lucide-react";
import { recordAttendance } from "../actions/attendance";

export default async function AttendancePage() {
    const supabase = await createClient();

    // Fetch required data for dropdowns
    const [{ data: projects }, { data: employees }, { data: attendance }] = await Promise.all([
        supabase.from("project").select("project_id, project_name").order("project_name"),
        supabase.from("employee").select("employee_id, name, role").order("name"),
        supabase.from("attendance")
            .select(`
        attendance_id,
        date,
        hours_worked,
        project ( project_name ),
        employee ( name, role )
      `)
            .order("date", { ascending: false })
            .limit(50)
    ]);

    return (
        <div className="page-container">
            <h1 className="page-title">
                <CalendarClock /> Attendance
            </h1>

            <div className="card">
                <h2 className="card-title">Record Daily Attendance</h2>
                <form action={recordAttendance}>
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
                            <label htmlFor="employee_id" className="form-label">Select Employee</label>
                            <select id="employee_id" name="employee_id" className="form-input" required defaultValue="">
                                <option value="" disabled>-- Select Employee --</option>
                                {employees?.map((e) => (
                                    <option key={e.employee_id} value={e.employee_id}>{e.name} ({e.role})</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="date" className="form-label">Date</label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                className="form-input"
                                required
                                defaultValue={new Date().toISOString().split('T')[0]}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="hours_worked" className="form-label">Hours Worked</label>
                            <input type="number" id="hours_worked" name="hours_worked" step="0.5" min="0" max="24" className="form-input" required />
                        </div>
                    </div>

                    <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
                        <button type="submit" className="btn">
                            <Plus size={16} /> Record Attendance
                        </button>
                    </div>
                </form>
            </div>

            <div className="card">
                <h2 className="card-title">Recent Attendance Records</h2>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Employee Name</th>
                                <th>Project</th>
                                <th>Hours Worked</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendance && attendance.length > 0 ? (
                                attendance.map((record: any) => (
                                    <tr key={record.attendance_id}>
                                        <td style={{ fontWeight: 500, color: "var(--primary)" }}>
                                            {new Date(record.date).toLocaleDateString()}
                                        </td>
                                        <td>
                                            <div>
                                                <span style={{ fontWeight: 500 }}>{record.employee?.name}</span>
                                                <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b' }}>
                                                    {record.employee?.role}
                                                </span>
                                            </div>
                                        </td>
                                        <td>{record.project?.project_name}</td>
                                        <td>
                                            <span style={{
                                                fontWeight: 600,
                                                color: record.hours_worked >= 8 ? '#10b981' : '#f59e0b'
                                            }}>
                                                {record.hours_worked} hrs
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                        No attendance records found. Add a record to see it listed here.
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
