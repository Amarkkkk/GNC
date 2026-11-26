import OverviewStats from "../../components/admin/overviewStats";

export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Dashboard Overview
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Monitor campus navigation activity and user statistics.
                </p>
            </div>

            <OverviewStats />
        </div>
    );
}
