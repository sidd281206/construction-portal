"use client";

import { useState } from "react";
import { Edit } from "lucide-react";
import { Modal } from "../Modal";
import { DeleteButton } from "../DeleteButton";
import { updateProject, deleteProject } from "@/app/actions/projects";

interface ProjectActionsProps {
    project: any;
}

export function ProjectActions({ project }: ProjectActionsProps) {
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
            <DeleteButton onDelete={async () => await deleteProject(project.project_id)} itemName={project.project_name} />

            <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Project">
                <form action={async (formData) => {
                    await updateProject(formData);
                    setIsEditOpen(false);
                }}>
                    <input type="hidden" name="project_id" value={project.project_id} />
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Project Name</label>
                        <input type="text" name="project_name" className="form-input" required defaultValue={project.project_name} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Location</label>
                        <input type="text" name="location" className="form-input" required defaultValue={project.location} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Start Date</label>
                        <input type="date" name="start_date" className="form-input" required defaultValue={project.start_date} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">End Date</label>
                        <input type="date" name="end_date" className="form-input" required defaultValue={project.end_date} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1rem" }}>
                        <label className="form-label">Budget</label>
                        <input type="number" name="budget" step="0.01" min="0" className="form-input" required defaultValue={project.budget} />
                    </div>
                    <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                        <label className="form-label">Status</label>
                        <select name="status" className="form-input" required defaultValue={project.status}>
                            <option value="Planned">Planned</option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                        </select>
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
