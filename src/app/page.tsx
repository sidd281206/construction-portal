import { LayoutDashboard, HardHat, ShieldCheck, Database } from "lucide-react";

export default function Home() {
  return (
    <div className="page-container">
      <h1 className="page-title">
        <LayoutDashboard /> Dashboard
      </h1>

      <div className="card" style={{ maxWidth: "800px", margin: "0 auto", marginTop: "2rem" }}>
        <div style={{ textAlign: "center", padding: "2rem 0" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            backgroundColor: "rgba(245, 158, 11, 0.1)",
            color: "var(--accent)",
            marginBottom: "1.5rem"
          }}>
            <HardHat size={40} />
          </div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem", color: "var(--primary)" }}>
            Welcome to BuildCore Data Portal
          </h2>
          <p style={{ color: "#64748b", lineHeight: "1.6", marginBottom: "2rem" }}>
            This system is designed exclusively for operational data entry. Please use the navigation menu on the left to record daily site activities, manage materials, and track project expenses.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.5rem",
            textAlign: "left",
            backgroundColor: "#f8fafc",
            padding: "1.5rem",
            borderRadius: "0.5rem",
            border: "1px solid var(--border)"
          }}>
            <div style={{ display: "flex", gap: "1rem" }}>
              <Database size={24} style={{ color: "#3b82f6" }} />
              <div>
                <h3 style={{ fontSize: "0.875rem", fontWeight: "600", marginBottom: "0.25rem" }}>Centralized Storage</h3>
                <p style={{ fontSize: "0.75rem", color: "#64748b" }}>All entered data is securely saved directly to the central SQL database.</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <ShieldCheck size={24} style={{ color: "#10b981" }} />
              <div>
                <h3 style={{ fontSize: "0.875rem", fontWeight: "600", marginBottom: "0.25rem" }}>Analytics Ready</h3>
                <p style={{ fontSize: "0.75rem", color: "#64748b" }}>Data flows seamlessly into Power BI for dashboarding and reporting.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
