import { useState, useEffect } from "react";
import { analyticsApi } from "../services/api";

export default function Analytics() {
  const [analytics, setAnalytics] = useState({
    revenue: {
      daily: [],
      monthly: [],
      total: 0,
    },
    users: {
      daily: [],
      total: 0,
      byRole: {
        employees: 0,
        employers: 0,
      },
    },
    jobs: {
      daily: [],
      total: 0,
      byCategory: {},
      byStatus: {
        pending: 0,
        approved: 0,
        rejected: 0,
      },
    },
    applications: {
      daily: [],
      total: 0,
      successRate: 0,
    },
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("week"); // week, month, year
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await analyticsApi.getDashboardStats();

      // Transform the data to match our component structure
      setAnalytics({
        revenue: {
          daily: generateMockDailyData(), // You'd need to implement this endpoint
          total: data.revenue?.total || 0,
        },
        users: {
          daily: generateMockDailyData(), // You'd need to implement this endpoint
          total: data.users?.total || 0,
          byRole: {
            employees: data.users?.employees || 0,
            employers: data.users?.employers || 0,
          },
        },
        jobs: {
          daily: generateMockDailyData(), // You'd need to implement this endpoint
          total: data.jobs?.total || 0,
          byCategory:
            data.jobs?.byCategory?.reduce((acc, item) => {
              acc[item._id] = item.count;
              return acc;
            }, {}) || {},
          byStatus: {
            pending: data.jobs?.pending || 0,
            approved: data.jobs?.live || 0,
            rejected: data.jobs?.rejected || 0,
          },
        },
        applications: {
          daily: generateMockDailyData(), // You'd need to implement this endpoint
          total: data.applications?.total || 0,
          successRate:
            data.applications?.total > 0
              ? ((data.applications?.paid || 0) / data.applications?.total) *
                100
              : 0,
        },
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
      setError("Failed to load analytics data");

      // Mock data fallback for development
      setAnalytics({
        revenue: {
          daily: [
            { date: "2024-01-09", amount: 45 },
            { date: "2024-01-10", amount: 65 },
            { date: "2024-01-11", amount: 25 },
            { date: "2024-01-12", amount: 85 },
            { date: "2024-01-13", amount: 125 },
            { date: "2024-01-14", amount: 95 },
            { date: "2024-01-15", amount: 155 },
          ],
          total: 2450,
        },
        users: {
          daily: [
            { date: "2024-01-09", count: 3 },
            { date: "2024-01-10", count: 5 },
            { date: "2024-01-11", count: 2 },
            { date: "2024-01-12", count: 7 },
            { date: "2024-01-13", count: 4 },
            { date: "2024-01-14", count: 6 },
            { date: "2024-01-15", count: 8 },
          ],
          total: 147,
          byRole: {
            employees: 89,
            employers: 58,
          },
        },
        jobs: {
          daily: [
            { date: "2024-01-09", count: 1 },
            { date: "2024-01-10", count: 2 },
            { date: "2024-01-11", count: 0 },
            { date: "2024-01-12", count: 3 },
            { date: "2024-01-13", count: 1 },
            { date: "2024-01-14", count: 2 },
            { date: "2024-01-15", count: 1 },
          ],
          total: 23,
          byCategory: {
            Technology: 8,
            Healthcare: 3,
            Finance: 4,
            Marketing: 5,
            Sales: 2,
            Other: 1,
          },
          byStatus: {
            pending: 5,
            approved: 16,
            rejected: 2,
          },
        },
        applications: {
          daily: [
            { date: "2024-01-09", count: 8 },
            { date: "2024-01-10", count: 12 },
            { date: "2024-01-11", count: 5 },
            { date: "2024-01-12", count: 15 },
            { date: "2024-01-13", count: 9 },
            { date: "2024-01-14", count: 18 },
            { date: "2024-01-15", count: 22 },
          ],
          total: 312,
          successRate: 78.5,
        },
      });
    } finally {
      setLoading(false);
    }
  };

  // Helper function to generate mock daily data
  const generateMockDailyData = () => {
    const days = 7; // Last 7 days
    const data = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toISOString().split("T")[0],
        amount: Math.floor(Math.random() * 100) + 20,
        count: Math.floor(Math.random() * 20) + 2,
      });
    }
    return data;
  };

  const SimpleChart = ({ data, title, color = "blue", type = "line" }) => {
    const maxValue = Math.max(...data.map((d) => d.amount || d.count));

    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
        <div className="h-40 flex items-end space-x-1">
          {data.map((item, index) => {
            const height = ((item.amount || item.count) / maxValue) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                {type === "bar" ? (
                  <div
                    className={`w-full bg-${color}-500 rounded-t`}
                    style={{ height: `${height}%` }}
                  ></div>
                ) : (
                  <div className="w-full h-full relative">
                    {index > 0 && (
                      <svg className="absolute inset-0 w-full h-full">
                        <line
                          x1="0%"
                          y1={`${
                            100 -
                            ((data[index - 1].amount || data[index - 1].count) /
                              maxValue) *
                              100
                          }%`}
                          x2="100%"
                          y2={`${100 - height}%`}
                          stroke={`rgb(${
                            color === "blue"
                              ? "59 130 246"
                              : color === "green"
                              ? "34 197 94"
                              : "239 68 68"
                          })`}
                          strokeWidth="2"
                        />
                      </svg>
                    )}
                    <div
                      className={`absolute w-2 h-2 bg-${color}-500 rounded-full transform -translate-x-1/2`}
                      style={{ bottom: `${height}%`, left: "50%" }}
                    ></div>
                  </div>
                )}
                <span className="text-xs text-gray-500 mt-2">
                  {new Date(item.date).getDate()}
                </span>
                <span className="text-xs font-medium text-gray-700">
                  {item.amount ? `$${item.amount}` : item.count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const PieChart = ({ data, title, colors }) => {
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);

    return (
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
        <div className="space-y-3">
          {Object.entries(data).map(([key, value], index) => {
            const percentage = ((value / total) * 100).toFixed(1);
            return (
              <div key={key} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      colors[index % colors.length]
                    }`}
                  ></div>
                  <span className="text-sm text-gray-700">{key}</span>
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {value} ({percentage}%)
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const MetricCard = ({ title, value, subtitle, icon, color = "blue" }) => (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div
            className={`h-8 w-8 rounded-md bg-${color}-500 flex items-center justify-center`}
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
            {subtitle && <dd className="text-sm text-gray-600">{subtitle}</dd>}
          </dl>
        </div>
      </div>
    </div>
  );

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
              Analytics & Reports
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Comprehensive insights into your WhatsApp job portal performance
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <span className="text-red-400">⚠️</span>
                  </div>
                  <div className="ml-2">
                    <p className="text-sm text-red-800">{error}</p>
                    <button
                      onClick={fetchAnalytics}
                      className="mt-1 text-xs text-red-600 hover:text-red-500 underline"
                    >
                      Retry
                    </button>
                  </div>
                </div>
              </div>
            )}
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="year">Last Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Revenue"
          value={`$${analytics.revenue.total}`}
          subtitle="All time earnings"
          icon="💰"
          color="green"
        />
        <MetricCard
          title="Total Users"
          value={analytics.users.total}
          subtitle={`${analytics.users.byRole.employees} employees, ${analytics.users.byRole.employers} employers`}
          icon="👥"
          color="blue"
        />
        <MetricCard
          title="Active Jobs"
          value={analytics.jobs.byStatus.approved}
          subtitle={`${analytics.jobs.byStatus.pending} pending approval`}
          icon="💼"
          color="purple"
        />
        <MetricCard
          title="Success Rate"
          value={`${analytics.applications.successRate}%`}
          subtitle="Application to payment conversion"
          icon="📈"
          color="indigo"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <SimpleChart
          data={analytics.revenue.daily}
          title="Daily Revenue"
          color="green"
          type="bar"
        />
        <SimpleChart
          data={analytics.applications.daily}
          title="Daily Applications"
          color="blue"
          type="line"
        />
        <SimpleChart
          data={analytics.users.daily}
          title="New Users"
          color="purple"
          type="bar"
        />
        <SimpleChart
          data={analytics.jobs.daily}
          title="Job Postings"
          color="indigo"
          type="line"
        />
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <PieChart
          data={analytics.jobs.byCategory}
          title="Jobs by Category"
          colors={[
            "bg-blue-500",
            "bg-green-500",
            "bg-purple-500",
            "bg-yellow-500",
            "bg-red-500",
            "bg-indigo-500",
          ]}
        />
        <PieChart
          data={analytics.jobs.byStatus}
          title="Job Status Distribution"
          colors={["bg-yellow-500", "bg-green-500", "bg-red-500"]}
        />
      </div>

      {/* Performance Insights */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Performance Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              ${(analytics.revenue.total / analytics.users.total).toFixed(0)}
            </div>
            <div className="text-sm text-gray-600">Revenue per User</div>
          </div>
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {(analytics.applications.total / analytics.jobs.total).toFixed(1)}
            </div>
            <div className="text-sm text-gray-600">Applications per Job</div>
          </div>
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {(
                (analytics.jobs.byStatus.approved / analytics.jobs.total) *
                100
              ).toFixed(0)}
              %
            </div>
            <div className="text-sm text-gray-600">Job Approval Rate</div>
          </div>
        </div>
      </div>

      {/* Export Actions */}
      <div className="mt-8 flex justify-end space-x-4">
        <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Export CSV
        </button>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Generate Report
        </button>
        <button className="bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Share Dashboard
        </button>
      </div>
    </div>
  );
}
