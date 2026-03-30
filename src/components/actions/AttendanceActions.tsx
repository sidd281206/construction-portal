"use client";

import { useState } from "react";
import { Edit } from "lucide-react";
import { Modal } from "../Modal";
import { DeleteButton } from "../DeleteButton";
import { updateAttendance, deleteAttendance } from "@/app/actions/attendance";

interface AttendanceActionsProps {
    record: any;
    projects: any[];
    employees: any[];
}

export function AttendanceActions({ record, projects, employees }: AttendanceActionsProps) {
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
            <DeleteButton onDelete={async () => await deleteAttendance(record.record_id || record.attendance_id)} itemName="this attendance record" />

            <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Attendance">
                <form action={async (formData) => {
                    await updateAttendance(formData);
                    setIsEditOpen(false);
                }}>
                    <input type="hidden" name="record_id" value={record.record_id || record.attendance_id} />
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Select Project</label>
                        <select name="project_id" className="form-input" required defaultValue={record.project?.project_id || record.project_id}>
                            <option value="" disabled>-- Select Project --</option>
                            {projects?.map((p) => (
                                <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Select Employee</label>
                        <select name="employee_id" className="form-input" required defaultValue={record.employee?.employee_id || record.employee_id}>
                            <option value="" disabled>-- Select Employee --</option>
                            {employees?.map((e) => (
                                <option key={e.employee_id} value={e.employee_id}>{e.name} ({e.role})</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Date</label>
                        <input type="date" name="date" className="form-input" required defaultValue={record.date} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                        <label className="form-label">Hours Worked</label>
                        <input type="number" name="hours_worked" step="0.5" min="0" max="24" className="form-input" required defaultValue={record.hours_worked} />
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
