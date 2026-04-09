"use client";

import { ClientFilterSort } from "@/components/ClientFilterSort";
import { MaterialActions } from "@/components/actions/MaterialActions";

interface MaterialTableProps {
    usageLogs: any[];
    projects: any[];
    materials: any[];
}

export function MaterialTable({ usageLogs, projects, materials }: MaterialTableProps) {
    return (
        <ClientFilterSort
            data={usageLogs || []}
            searchKeys={["project.project_name", "material.material_name"]}
            sortOptions={[
                { label: "Date", field: "usage_date" },
                { label: "Quantity", field: "quantity_used" }
            ]}
        >
            {(filteredLogs) => (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Project</th>
                            <th>Material Name</th>
                            <th>Quantity</th>
                            <th>Total Cost</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLogs && filteredLogs.length > 0 ? (
                            filteredLogs.map((log: any) => {
                                const unitCost = log.material?.unit_cost || 0;
                                const totalCost = unitCost * log.quantity_used;

                                return (
                                    <tr key={log.usage_id}>
                                        <td suppressHydrationWarning style={{ fontWeight: 500, color: "var(--primary)" }}>
                                            {new Date(log.usage_date).toLocaleDateString()}
                                        </td>
                                        <td>{log.project?.project_name}</td>
                                        <td>{log.material?.material_name}</td>
                                        <td>{log.quantity_used} units</td>
                                        <td suppressHydrationWarning style={{ fontWeight: 600, color: '#ef4444' }}>
                                            ₹{totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>
                                        <td>
                                            <MaterialActions usageLog={log} projects={projects || []} materials={materials || []} />
                                        </td>
                                    </tr>
                                )
                            })
                        ) : (
                            <tr>
                                <td colSpan={6} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                    No material usage logs found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </ClientFilterSort>
    );
}
