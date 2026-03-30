import { KPICard } from "@/components/KPICard";
import { SimpleBarChart, ComposedBarLineChart } from "@/components/charts/Charts";
import { ProjectFilter } from "@/components/ProjectFilter";
import { getAnalyticsData } from "@/utils/analytics";
import { LayoutDashboard, Building2, TrendingUp, AlertTriangle } from "lucide-react";

export default async function DashboardOverview({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const projectId = params?.projectId as string | undefined;

  const data = await getAnalyticsData(projectId);
  const { overall, projectStats, projectList } = data;

  // Format data for the chart: Budget vs Cost
  const chartData = projectStats.map(p => ({
    name: p.name,
    Budget: p.budget,
    Cost: p.totalCost,
    Overrun: p.overrun > 0 ? p.overrun : 0
  }));

  // In India we use the generic ⟨₹⟩ icon in our designs via Lucide but `IndianRupee` isn't always stable depending on lucide version.
  // Using TrendingUp as a safe fallback or importing it securely.
  const IndianRupeeIcon = () => <TrendingUp size={24} />;

  return (
    <div className="page-container">
      <h1 className="page-title">
        <LayoutDashboard /> Project Overview
      </h1>

      <ProjectFilter projects={projectList} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <KPICard
          title={projectId ? "Selected Project" : "Total Projects"}
          value={overall.totalProjects}
          icon={<Building2 size={24} />}
          colorClass="blue"
        />
        <KPICard
          title="Total Budget"
          value={`₹${overall.totalBudget.toLocaleString('en-IN')}`}
          icon={<IndianRupeeIcon />}
          colorClass="emerald"
        />
        <KPICard
          title="Total Cost"
          value={`₹${overall.totalCost.toLocaleString('en-IN')}`}
          icon={<TrendingUp size={24} />}
          colorClass={overall.costOverrun > 0 ? "rose" : "emerald"}
          subtitle={`Labor + Material + Expenses`}
        />
        <KPICard
          title="Cost Overrun"
          value={overall.costOverrun > 0 ? `+₹${overall.costOverrun.toLocaleString('en-IN')}` : `₹${overall.costOverrun.toLocaleString('en-IN')}`}
          icon={<AlertTriangle size={24} />}
          colorClass={overall.costOverrun > 0 ? "rose" : "emerald"}
          subtitle={`${overall.costOverrunPercentage.toFixed(1)}% of Budget`}
        />
      </div>

      <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
        <h2 className="card-title" style={{ marginBottom: '1.5rem' }}>{!projectId ? "Financial Overview: Budget vs Actual" : "Budget vs Actual Cost"}</h2>
        <div style={{ flex: 1, minHeight: 0 }}>
          {!projectId ? (
            <ComposedBarLineChart
              data={chartData}
              xKey="name"
              barKeys={["Budget", "Cost"]}
              lineKeys={["Overrun"]}
              colors={['#94a3b8', '#3b82f6', '#ef4444']}
            />
          ) : (
            <SimpleBarChart
              data={chartData}
              xKey="name"
              yKeys={["Budget", "Cost"]}
              colors={['#94a3b8', '#3b82f6']}
            />
          )}
        </div>
      </div>
    </div>
  );
}
