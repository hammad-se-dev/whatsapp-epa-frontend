import { useState, useEffect } from "react";
import { analyticsApi } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalApplications: 0,
    activeJobs: 0,
    pendingApprovals: 0,
    todayRevenue: 0,
    todayApplications: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [dashboardStats, recentActivityData] = await Promise.all([
        analyticsApi.getDashboardStats(),
        analyticsApi.getRecentActivity(),
      ]);

      // Transform the data to match our component state
      setStats({
        totalRevenue: dashboardStats.revenue?.total || 0,
        totalApplications: dashboardStats.applications?.total || 0,
        activeJobs: dashboardStats.jobs?.live || 0,
        pendingApprovals: dashboardStats.jobs?.pending || 0,
        todayRevenue:
          dashboardStats.recent?.applications * 5 +
            dashboardStats.recent?.jobs * 20 || 0,
        todayApplications: dashboardStats.recent?.applications || 0,
      });

      setRecentActivity(recentActivityData || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setError("Failed to load dashboard data");

      // Use fallback mock data on error
      setStats({
        totalRevenue: 2450,
        totalApplications: 89,
        activeJobs: 23,
        pendingApprovals: 5,
        todayRevenue: 125,
        todayApplications: 12,
      });

      setRecentActivity([
        {
          id: 1,
          type: "application",
          user: "+1234567890",
          job: "Software Engineer",
          time: "5 minutes ago",
          amount: "$5",
        },
        {
          id: 2,
          type: "job_posting",
          user: "+1987654321",
          job: "Marketing Manager",
          time: "15 minutes ago",
          amount: "$20",
        },
        {
          id: 3,
          type: "application",
          user: "+1122334455",
          job: "Data Analyst",
          time: "32 minutes ago",
          amount: "$5",
        },
        {
          id: 4,
          type: "approval",
          user: "Admin",
          job: "UX Designer",
          time: "1 hour ago",
          amount: "-",
        },
        {
          id: 5,
          type: "job_posting",
          user: "+1555666777",
          job: "Project Manager",
          time: "2 hours ago",
          amount: "$20",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div
              className={`h-8 w-8 rounded-md ${color} flex items-center justify-center`}
            >
              <span className="text-white text-lg">{icon}</span>
            </div>
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">
                {title}
              </dt>
              <dd className="text-lg font-medium text-gray-900">{value}</dd>
              {subtitle && (
                <dd className="text-sm text-gray-600">{subtitle}</dd>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );

  const ActivityItem = ({ activity }) => {
    const getActivityIcon = (type) => {
      switch (type) {
        case "application":
          return "📝";
        case "job_posting":
          return "💼";
        case "approval":
          return "✅";
        default:
          return "📄";
      }
    };

    const getActivityColor = (type) => {
      switch (type) {
        case "application":
          return "text-blue-600";
        case "job_posting":
          return "text-green-600";
        case "approval":
          return "text-indigo-600";
        default:
          return "text-gray-600";
      }
    };

    const getActivityText = (activity) => {
      switch (activity.type) {
        case "application":
          return `${activity.user} applied for ${activity.job}`;
        case "job_posting":
          return `${activity.user} posted ${activity.job}`;
        case "approval":
          return `Job "${activity.job}" was approved`;
        default:
          return "Unknown activity";
      }
    };

    return (
      <div className="flex items-center py-3">
        <div className="flex-shrink-0">
          <span className="text-lg">{getActivityIcon(activity.type)}</span>
        </div>
        <div className="ml-3 flex-1">
          <p className={`text-sm ${getActivityColor(activity.type)}`}>
            {getActivityText(activity)}
          </p>
          <p className="text-xs text-gray-500">{activity.time}</p>
        </div>
        {activity.amount !== "-" && (
          <div className="flex-shrink-0">
            <span className="text-sm font-medium text-green-600">
              {activity.amount}
            </span>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Monitor your WhatsApp job portal performance and activity
            </p>
          </div>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <span className="text-red-400">⚠️</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-800">{error}</p>
                  <button
                    onClick={fetchDashboardData}
                    className="mt-2 text-sm text-red-600 hover:text-red-500 underline"
                  >
                    Try again
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 mb-8">
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue}`}
          icon="💰"
          color="bg-green-500"
          subtitle={`+$${stats.todayRevenue} today`}
        />
        <StatCard
          title="Total Applications"
          value={stats.totalApplications}
          icon="📝"
          color="bg-blue-500"
          subtitle={`+${stats.todayApplications} today`}
        />
        <StatCard
          title="Active Jobs"
          value={stats.activeJobs}
          icon="💼"
          color="bg-indigo-500"
        />
        <StatCard
          title="Pending Approvals"
          value={stats.pendingApprovals}
          icon="⏳"
          color="bg-yellow-500"
        />
        <StatCard
          title="Avg. Application Fee"
          value="$5.00"
          icon="📊"
          color="bg-purple-500"
        />
        <StatCard
          title="Avg. Posting Fee"
          value="$20.00"
          icon="📈"
          color="bg-pink-500"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Recent Activity
            </h3>
            <div className="flow-root">
              <ul className="divide-y divide-gray-200">
                {recentActivity.map((activity) => (
                  <li key={activity.id}>
                    <ActivityItem activity={activity} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4">
              <button className="text-sm text-indigo-600 hover:text-indigo-900">
                View all activity →
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <span className="text-lg mr-3">⏳</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      Review Pending Jobs
                    </p>
                    <p className="text-sm text-gray-500">
                      {stats.pendingApprovals} jobs waiting for approval
                    </p>
                  </div>
                </div>
              </button>

              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <span className="text-lg mr-3">💬</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      View Conversations
                    </p>
                    <p className="text-sm text-gray-500">
                      Check recent WhatsApp interactions
                    </p>
                  </div>
                </div>
              </button>

              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <span className="text-lg mr-3">📊</span>
                  <div>
                    <p className="font-medium text-gray-900">Generate Report</p>
                    <p className="text-sm text-gray-500">
                      Export analytics and metrics
                    </p>
                  </div>
                </div>
              </button>

              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <span className="text-lg mr-3">⚙️</span>
                  <div>
                    <p className="font-medium text-gray-900">Bot Settings</p>
                    <p className="text-sm text-gray-500">
                      Configure WhatsApp responses
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
