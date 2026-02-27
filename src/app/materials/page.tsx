import { createClient } from "@/utils/supabase/server";
import { Package, Plus, ClipboardList } from "lucide-react";
import { addMaterial, recordMaterialUsage } from "../actions/materials";

export default async function MaterialsPage() {
    const supabase = await createClient();

    // Fetch required data for dropdowns and tables
    const [
        { data: projects },
        { data: materials },
        { data: usageLogs }
    ] = await Promise.all([
        supabase.from("project").select("project_id, project_name").order("project_name"),
        supabase.from("material").select("*").order("material_name"),
        supabase.from("material_usage")
            .select(`
        usage_id,
        quantity_used,
        usage_date,
        project ( project_name ),
        material ( material_name, unit_cost )
      `)
            .order("usage_date", { ascending: false })
            .limit(50)
    ]);

    return (
        <div className="page-container">
            <h1 className="page-title">
                <Package /> Materials Management
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                <div className="card">
                    <h2 className="card-title">A) Add New Material to Catalog</h2>
                    <form action={addMaterial}>
                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label htmlFor="material_name" className="form-label">Material Name</label>
                            <input type="text" id="material_name" name="material_name" className="form-input" required placeholder="e.g. Portland Cement (50kg)" />
                        </div>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="unit_cost" className="form-label">Unit Cost (₹)</label>
                            <input type="number" id="unit_cost" name="unit_cost" step="0.01" min="0" className="form-input" required placeholder="0.00" />
                        </div>

                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                            <button type="submit" className="btn btn-secondary">
                                <Plus size={16} /> Add Material
                            </button>
                        </div>
                    </form>
                </div>

                <div className="card">
                    <h2 className="card-title">B) Record Material Usage</h2>
                    <form action={recordMaterialUsage}>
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
                                <label htmlFor="material_id" className="form-label">Select Material</label>
                                <select id="material_id" name="material_id" className="form-input" required defaultValue="">
                                    <option value="" disabled>-- Select Material --</option>
                                    {materials?.map((m) => (
                                        <option key={m.material_id} value={m.material_id}>{m.material_name} (₹{m.unit_cost}/unit)</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="quantity_used" className="form-label">Quantity Used</label>
                                <input type="number" id="quantity_used" name="quantity_used" step="0.01" min="0" className="form-input" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="usage_date" className="form-label">Usage Date</label>
                                <input
                                    type="date"
                                    id="usage_date"
                                    name="usage_date"
                                    className="form-input"
                                    required
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                />
                            </div>
                        </div>

                        <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
                            <button type="submit" className="btn">
                                <ClipboardList size={16} /> Record Usage
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="card">
                <h2 className="card-title">Material Usage Log</h2>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Project</th>
                                <th>Material Name</th>
                                <th>Quantity</th>
                                <th>Total Cost</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usageLogs && usageLogs.length > 0 ? (
                                usageLogs.map((log: any) => {
                                    const unitCost = log.material?.unit_cost || 0;
                                    const totalCost = unitCost * log.quantity_used;

                                    return (
                                        <tr key={log.usage_id}>
                                            <td style={{ fontWeight: 500, color: "var(--primary)" }}>
                                                {new Date(log.usage_date).toLocaleDateString()}
                                            </td>
                                            <td>{log.project?.project_name}</td>
                                            <td>{log.material?.material_name}</td>
                                            <td>{log.quantity_used} units</td>
                                            <td style={{ fontWeight: 600, color: '#ef4444' }}>
                                                ₹{totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td colSpan={5} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                        No material usage logs found. Record a usage event to see it listed here.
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
