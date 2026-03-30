import { KPICard } from "@/components/KPICard";
import { StackedBarChart, SimplePieChart, DonutChart } from "@/components/charts/Charts";
import { getAnalyticsData } from "@/utils/analytics";
import { ReceiptIndianRupee, Pickaxe, Hammer, TrendingUp } from "lucide-react";

export default async function CostAnalyticsDashboard({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const projectId = params?.projectId as string | undefined;

    const data = await getAnalyticsData(projectId);
    const { overall, projectStats, expenseTypes } = data;
    
    // Formatting data for Donut Chart
    const donutChartData = Object.entries(expenseTypes).map(([key, val]) => ({
        name: key,
        value: val
    }));

    // Formatting chart data
    const barChartData = projectStats.map(p => ({
        name: p.name,
        "Labor Cost": p.laborCost,
        "Material Cost": p.materialCost,
        "Other Expenses": p.otherExpenses
    }));

    // Pie chart distribution
    const pieChartData = [
        { name: "Labor", value: overall.totalLaborCost },
        { name: "Material", value: overall.totalMaterialCost },
        { name: "Other Expenses", value: overall.totalOtherExpenses }
    ];

    const IndianRupeeIcon = () => <TrendingUp size={24} />;

    return (
        <div className="page-container">
            <h1 className="page-title">
                <ReceiptIndianRupee /> Cost Analytics
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <KPICard
                    title="Total Labor Cost"
                    value={`₹${overall.totalLaborCost.toLocaleString('en-IN')}`}
                    icon={<Pickaxe size={24} />}
                    colorClass="indigo"
                />
                <KPICard
                    title="Total Material Cost"
                    value={`₹${overall.totalMaterialCost.toLocaleString('en-IN')}`}
                    icon={<Hammer size={24} />}
                    colorClass="amber"
                />
                <KPICard
                    title="Other Expenses"
                    value={`₹${overall.totalOtherExpenses.toLocaleString('en-IN')}`}
                    icon={<IndianRupeeIcon />}
                    colorClass="rose"
                />
            </div>

            <div className="dashboard-grid-2-1">
                <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                    <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>{!projectId ? "Cost Breakdown by Project" : "Cost Breakdown"}</h2>
                    <div style={{ flex: 1, minHeight: 0 }}>
                        <StackedBarChart
                            data={barChartData}
                            xKey="name"
                            yKeys={["Labor Cost", "Material Cost", "Other Expenses"]}
                            colors={['#4f46e5', '#f59e0b', '#f43f5e']}
                        />
                    </div>
                </div>

                <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
                    <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>{!projectId ? "Expense Types Distribution" : "Cost Distribution"}</h2>
                    <div style={{ flex: 1, minHeight: 0 }}>
                        {!projectId ? (
                            <DonutChart
                                data={donutChartData}
                                nameKey="name"
                                dataKey="value"
                                centerLabel="Expenses"
                            />
                        ) : (
                            <SimplePieChart
                                data={pieChartData}
                                nameKey="name"
                                dataKey="value"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
