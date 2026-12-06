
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
    ];

    return (
        <div className="flex min-h-dvh flex-col bg-slate-50 lg:flex-row">
            <aside className="flex w-full shrink-0 flex-col bg-slate-900 p-3 text-white sm:p-4 lg:min-h-dvh lg:w-64 lg:p-5">
                <h2 className="mb-3 text-center text-lg font-bold lg:mb-8">
                    GNC ADMIN
                </h2>

                <nav className="flex gap-2 overflow-x-auto lg:flex-col">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            style={({ isActive }) => ({
                                padding: "12px",
                                borderRadius: "8px",
                                textDecoration: "none",
                                color: "white",
                                whiteSpace: "nowrap",
                                background: isActive
                                    ? "#2563eb"
                                    : "transparent"
                            })}
                        >
                            <span className="mr-2">
                                {item.icon}
                            </span>
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-3 lg:mt-auto">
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

            <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                <Outlet />
            </main>
        </div>
    );
}
