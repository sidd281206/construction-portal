"use client";

import { ClientFilterSort } from "@/components/ClientFilterSort";
import { ProjectActions } from "@/components/actions/ProjectActions";

interface ProjectTableProps {
    projects: any[];
}

export function ProjectTable({ projects }: ProjectTableProps) {
    return (
        <ClientFilterSort
            data={projects || []}
            searchKeys={["project_name", "location", "status"]}
            sortOptions={[
                { label: "Recently Added", field: "project_id" },
                { label: "Project Name", field: "project_name" },
                { label: "Start Date", field: "start_date" },
                { label: "Budget", field: "budget" }
            ]}
        >
            {(filteredProjects) => (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Project Name</th>
                            <th>Location</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Budget</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProjects && filteredProjects.length > 0 ? (
                            filteredProjects.map((project: any) => (
                                <tr key={project.project_id}>
                                    <td style={{ fontWeight: 500, color: "var(--primary)" }}>{project.project_name}</td>
                                    <td>{project.location}</td>
                                    <td suppressHydrationWarning>{project.start_date ? new Date(project.start_date).toLocaleDateString() : 'N/A'}</td>
                                    <td suppressHydrationWarning>{project.end_date ? new Date(project.end_date).toLocaleDateString() : 'N/A'}</td>
                                    <td suppressHydrationWarning>₹{Number(project.budget).toLocaleString('en-IN')}</td>
                                    <td>
                                        <span className={`status-badge status-${project.status?.toLowerCase()}`}>
                                            {project.status}
                                        </span>
                                    </td>
                                    <td>
                                        <ProjectActions project={project} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                    No projects found matching the criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </ClientFilterSort>
    );
}
