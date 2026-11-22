export default function AdminDashboard() {
    return (
        <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome to the GNC Campus Locator Administration Panel.</p>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px",
                marginTop: "30px"
            }}>

                <DashboardCard
                    title="Active Users"
                    value="0"
                    description="Currently monitoring campus users"
                />

                <DashboardCard
                    title="Active Teachers"
                    value="0"
                    description="Teachers currently online"
                />

                <DashboardCard
                    title="Total Sessions"
                    value="0"
                    description="User navigation sessions"
                />

                <DashboardCard
                    title="Destinations Reached"
                    value="0"
                    description="Successfully reached destinations"
                />

            </div>
        </div>
    );
}

function DashboardCard({ title, value, description }) {
    return (
        <div style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
        }}>
            <p style={{ color: "#64748b" }}>{title}</p>
            <h2 style={{ fontSize: "32px", margin: "10px 0" }}>
                {value}
            </h2>
            <small style={{ color: "#94a3b8" }}>
                {description}
            </small>
        </div>
    );
}