
import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminUsername");

        navigate("/admin/login", { replace: true });
    };

    const navItems = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: "📊"
        },
        {
            name: "Live Monitoring",
            path: "/admin/monitoring",
            icon: "📍"
        },
        {
            name: "User Sessions",
            path: "/admin/sessions",
            icon: "👥"
        },
        {
            name: "Analytics",
            path: "/admin/analytics",
            icon: "📈"
        }
    ];

    return (
        <div style={{
            display: "flex",
            minHeight: "100vh",
            background: "#f8fafc"
        }}>

            {/* SIDEBAR */}
            <aside style={{
                width: "250px",
                background: "#0f172a",
                color: "white",
                padding: "25px 15px",
                display: "flex",
                flexDirection: "column"
            }}>

                <h2 style={{
                    textAlign: "center",
                    marginBottom: "35px"
                }}>
                    GNC ADMIN
                </h2>

                <nav style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px"
                }}>

                    {navItems.map((item) => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            style={({ isActive }) => ({
                                padding: "13px",
                                borderRadius: "8px",
                                textDecoration: "none",
                                color: "white",
                                background: isActive
                                    ? "#2563eb"
                                    : "transparent"
                            })}
                        >
                            <span style={{ marginRight: "10px" }}>
                                {item.icon}
                            </span>

                            {item.name}
                        </NavLink>

                    ))}

                </nav>

                <div style={{ marginTop: "auto" }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            width: "100%",
                            padding: "12px",
                            background: "#dc2626",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer"
                        }}
                    >
                        Logout
                    </button>
                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main style={{
                flex: 1,
                padding: "30px",
                minWidth: 0
            }}>
                <Outlet />
            </main>

        </div>
    );
}
