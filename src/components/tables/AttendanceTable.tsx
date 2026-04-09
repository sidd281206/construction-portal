"use client";

import { ClientFilterSort } from "@/components/ClientFilterSort";
import { AttendanceActions } from "@/components/actions/AttendanceActions";

interface AttendanceTableProps {
    attendance: any[];
    projects: any[];
    employees: any[];
}

export function AttendanceTable({ attendance, projects, employees }: AttendanceTableProps) {
    return (
        <ClientFilterSort
            data={attendance || []}
            searchKeys={["employee.name", "project.project_name", "employee.role"]}
            sortOptions={[
                { label: "Date", field: "date" },
                { label: "Hours Worked", field: "hours_worked" }
            ]}
        >
            {(filteredAttendance) => (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Employee Name</th>
                            <th>Project</th>
                            <th>Hours Worked</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAttendance && filteredAttendance.length > 0 ? (
                            filteredAttendance.map((record: any) => (
                                <tr key={record.attendance_id}>
                                    <td suppressHydrationWarning style={{ fontWeight: 500, color: "var(--primary)" }}>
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
                                    <td>
                                        <AttendanceActions record={record} projects={projects || []} employees={employees || []} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                    No attendance records found matching the criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </ClientFilterSort>
    );
}
