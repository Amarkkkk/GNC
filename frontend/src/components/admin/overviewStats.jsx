
import { useEffect, useState } from "react";
import { getAdminDashboardOverview } from "../../services/campusAPI";

const summaryCards = [
    {
        title: "Active Users",
        key: "activeUsers",
        description: "Currently active users",
        icon: "👥",
        color: "blue",
    },
    {
        title: "Active Navigations",
        key: "activeNavigations",
        description: "Ongoing navigation sessions",
        icon: "🧭",
        color: "violet",
    },
    {
        title: "Total Visits",
        key: "totalVisits",
        description: "Total navigation sessions",
        icon: "📍",
        color: "amber",
    },
    {
        title: "Completed Navigations",
        key: "completedNavigations",
        description: "Successfully reached destinations",
        icon: "✓",
        color: "emerald",
    },
];

const colorStyles = {
    blue: {
        icon: "bg-blue-100 text-blue-600",
        accent: "border-l-blue-500",
    },
    violet: {
        icon: "bg-violet-100 text-violet-600",
        accent: "border-l-violet-500",
    },
    amber: {
        icon: "bg-amber-100 text-amber-600",
        accent: "border-l-amber-500",
    },
    emerald: {
        icon: "bg-emerald-100 text-emerald-600",
        accent: "border-l-emerald-500",
    },
};

export default function OverviewStats() {
    const [stats, setStats] = useState({
        activeUsers: 0,
        activeNavigations: 0,
        totalVisits: 0,
        completedNavigations: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardOverview = async () => {
            try {
                const token = sessionStorage.getItem("adminToken");

                const data = await getAdminDashboardOverview(token);

                setStats(data);
                setError("");
            } catch (err) {
                console.error("Dashboard statistics error:", err);
                setError(err.message || "Failed to load dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardOverview();
    }, []);

    return (
        <div>
            {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {summaryCards.map((card) => (
                    <div
                        key={card.title}
                        className={`rounded-xl border border-gray-200 border-l-4 ${colorStyles[card.color].accent} bg-white p-5 shadow-sm transition-shadow hover:shadow-md`}
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    {card.title}
                                </p>

                                <h2 className="mt-3 text-3xl font-bold text-gray-900">
                                    {loading ? "..." : (stats[card.key] ?? 0).toLocaleString()}
                                </h2>
                            </div>

                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl font-bold ${colorStyles[card.color].icon}`}
                            >
                                {card.icon}
                            </div>
                        </div>

                        <p className="mt-3 text-xs text-gray-500">
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
