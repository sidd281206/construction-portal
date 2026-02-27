import { createClient } from "@/utils/supabase/server";
import { Building2, Plus } from "lucide-react";
import { addProject } from "../actions/projects";

export default async function ProjectsPage() {
    const supabase = await createClient();

    // Fetch existing projects
    const { data: projects, error } = await supabase
        .from("project")
        .select("*")
        .order("project_id", { ascending: false });

    if (error) {
        console.error("Error fetching projects:", error);
    }

    return (
        <div className="page-container">
            <h1 className="page-title">
                <Building2 /> Projects
            </h1>

            <div className="card">
                <h2 className="card-title">Add New Project</h2>
                <form action={addProject}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="project_name" className="form-label">Project Name</label>
                            <input type="text" id="project_name" name="project_name" className="form-input" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="location" className="form-label">Location</label>
                            <input type="text" id="location" name="location" className="form-input" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="start_date" className="form-label">Start Date</label>
                            <input type="date" id="start_date" name="start_date" className="form-input" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="end_date" className="form-label">End Date</label>
                            <input type="date" id="end_date" name="end_date" className="form-input" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="budget" className="form-label">Budget</label>
                            <input type="number" id="budget" name="budget" step="0.01" min="0" className="form-input" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="status" className="form-label">Status</label>
                            <select id="status" name="status" className="form-input" required defaultValue="Planned">
                                <option value="Planned">Planned</option>
                                <option value="Active">Active</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
                        <button type="submit" className="btn">
                            <Plus size={16} /> Save Project
                        </button>
                    </div>
                </form>
            </div>

            <div className="card">
                <h2 className="card-title">Project Records</h2>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Project Name</th>
                                <th>Location</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Budget</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects && projects.length > 0 ? (
                                projects.map((project) => (
                                    <tr key={project.project_id}>
                                        <td style={{ fontWeight: 500, color: "var(--primary)" }}>{project.project_name}</td>
                                        <td>{project.location}</td>
                                        <td>{project.start_date ? new Date(project.start_date).toLocaleDateString() : 'N/A'}</td>
                                        <td>{project.end_date ? new Date(project.end_date).toLocaleDateString() : 'N/A'}</td>
                                        <td>₹{Number(project.budget).toLocaleString('en-IN')}</td>
                                        <td>
                                            <span className={`status-badge status-${project.status.toLowerCase()}`}>
                                                {project.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                        No projects found. Add a project to see it listed here.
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
