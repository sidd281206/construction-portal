import { KPICard } from "@/components/KPICard";
import { SimpleBarChart, ComposedBarLineChart } from "@/components/charts/Charts";
import { getAnalyticsData } from "@/utils/analytics";
import { Users, Clock, Activity, HardHat } from "lucide-react";

export default async function WorkforceAnalyticsDashboard({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const projectId = params?.projectId as string | undefined;

    const data = await getAnalyticsData(projectId);
    const { overall, projectStats, employeeStats } = data;

    // Formatting chart data for Hours per Employee
    const topEmployees = employeeStats.slice(0, 10).map(e => ({
        name: e.name,
        "Total Hours": e.totalHours
    }));

    // Formatting chart data for Employees per project
    const projectWorkforce = projectStats.map(p => ({
        name: p.name,
        "Workers Assigned": p.employeeCount
    }));

    // Data for Composed Chart
    const composedWorkforceData = projectStats.map(p => ({
        name: p.name,
        "Workers Assigned": p.employeeCount,
        "Total Hours": p.hours
    }));

    return (
        <div className="page-container">
            <h1 className="page-title">
                <Users /> Workforce Analytics
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <KPICard
                    title="Total Hours Worked"
                    value={`${overall.totalHoursWorked}`}
                    icon={<Clock size={24} />}
                    colorClass="sky"
                    subtitle={projectId ? "For selected project" : "Aggregated across all projects"}
                />
                <KPICard
                    title="Workforce Size"
                    value={overall.totalEmployees}
                    icon={<HardHat size={24} />}
                    colorClass="amber"
                    subtitle="Active distinct employees"
                />
                <KPICard
                    title="Avg Hours / Project"
                    value={overall.totalProjects > 0 ? (overall.totalHoursWorked / overall.totalProjects).toFixed(1) : 0}
                    icon={<Activity size={24} />}
                    colorClass="emerald"
                />
            </div>

            {!projectId ? (
                <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column', marginBottom: '2rem' }}>
                    <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>Workforce Allocation vs Hours Logged (per Project)</h2>
                    <div style={{ flex: 1, minHeight: 0 }}>
                        <ComposedBarLineChart
                            data={composedWorkforceData}
                            xKey="name"
                            barKeys={["Total Hours"]}
                            lineKeys={["Workers Assigned"]}
                            colors={['#0ea5e9', '#eab308']}
                        />
                    </div>
                </div>
            ) : (
                <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
                    <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
                        <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>Employees per Project</h2>
                        <div style={{ flex: 1, minHeight: 0 }}>
                            <SimpleBarChart
                                data={projectWorkforce}
                                xKey="name"
                                yKeys={["Workers Assigned"]}
                                colors={['#eab308']}
                            />
                        </div>
                    </div>

                    <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
                        <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>Top Employees by Hours (Productivity)</h2>
                        <div style={{ flex: 1, minHeight: 0 }}>
                            <SimpleBarChart
                                data={topEmployees}
                                xKey="name"
                                yKeys={["Total Hours"]}
                                colors={['#0ea5e9']}
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="card">
                <h2 className="card-title">Detailed Productivity Table</h2>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Total Hours Logged</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employeeStats.length > 0 ? employeeStats.map((emp) => (
                                <tr key={emp.id}>
                                    <td style={{ fontWeight: 500, color: "var(--primary)" }}>{emp.name}</td>
                                    <td>{emp.totalHours} hr</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={2} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                                        No attendance data found.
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
