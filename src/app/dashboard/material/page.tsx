import { KPICard } from "@/components/KPICard";
import { SimpleBarChart, SimpleLineChart, ScatterBubbleChart } from "@/components/charts/Charts";
import { getAnalyticsData } from "@/utils/analytics";
import { Package, Hammer, Box, TrendingUp } from "lucide-react";

export default async function MaterialAnalyticsDashboard({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const projectId = params?.projectId as string | undefined;

    const data = await getAnalyticsData(projectId);
    const { overall, materialStats } = data;

    // Formatting chart data for Most Used Materials
    const topMaterialsQty = [...materialStats].sort((a, b) => b.totalQty - a.totalQty).slice(0, 10).map(m => ({
        name: m.name,
        "Quantity Used": m.totalQty
    }));

    // Cost by material type
    const topMaterialsCost = [...materialStats].sort((a, b) => b.totalCost - a.totalCost).slice(0, 10).map(m => ({
        name: m.name,
        "Total Cost": m.totalCost
    }));

    // Data for Scatter Bubble Chart
    const scatterData = materialStats.map(m => ({
        name: m.name,
        quantity: m.totalQty,
        cost: m.totalCost
    }));

    const IndianRupeeIcon = () => <TrendingUp size={24} />;

    return (
        <div className="page-container">
            <h1 className="page-title">
                <Package /> Material Analytics
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <KPICard
                    title="Total Material Cost"
                    value={`₹${overall.totalMaterialCost.toLocaleString('en-IN')}`}
                    icon={<IndianRupeeIcon />}
                    colorClass="emerald"
                />
                <KPICard
                    title="Total Items Consumed"
                    value={overall.totalMaterialQuantity}
                    icon={<Box size={24} />}
                    colorClass="indigo"
                />
                <KPICard
                    title="Unique Materials Tracked"
                    value={materialStats.length}
                    icon={<Hammer size={24} />}
                    colorClass="amber"
                />
            </div>

            {!projectId ? (
                <div className="card" style={{ height: '450px', display: 'flex', flexDirection: 'column' }}>
                    <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>Material Efficiency: Quantity vs Total Cost</h2>
                    <div style={{ flex: 1, minHeight: 0 }}>
                        <ScatterBubbleChart
                            data={scatterData}
                            xAxis={{ dataKey: "quantity", name: "Quantity Used", unit: " units" }}
                            yAxis={{ dataKey: "cost", name: "Total Cost", unit: " ₹" }}
                            zAxis={{ dataKey: "cost", range: [50, 400], name: "Impact" }}
                            colors={['#8b5cf6', '#a855f7']}
                        />
                    </div>
                </div>
            ) : (
                <div className="dashboard-grid">
                    <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
                        <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>Most Consumed Materials (Qty)</h2>
                        <div style={{ flex: 1, minHeight: 0 }}>
                            <SimpleBarChart
                                data={topMaterialsQty}
                                xKey="name"
                                yKeys={["Quantity Used"]}
                                colors={['#6366f1']}
                            />
                        </div>
                    </div>

                    <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
                        <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>Highest Material Costs</h2>
                        <div style={{ flex: 1, minHeight: 0 }}>
                            <SimpleLineChart
                                data={topMaterialsCost}
                                xKey="name"
                                yKeys={["Total Cost"]}
                                colors={['#10b981']}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
