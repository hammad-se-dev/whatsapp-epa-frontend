import { useState, useEffect } from "react";
import { usersApi } from "../services/api";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, employees, employers
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await usersApi.getUsers();
      setUsers(data.users || data || []);
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Failed to load users");

      // Mock data fallback for development
      setUsers([
        {
          id: 1,
          phoneNumber: "+1234567890",
          role: "employee",
          name: "John Doe",
          lastActive: "2024-01-15T14:30:00Z",
          totalInteractions: 15,
          applicationsSubmitted: 3,
          paymentsTotal: 15,
          currentState: "browsing_jobs",
          joinedAt: "2024-01-10T09:00:00Z",
          preferredCategory: "Technology",
        },
        {
          id: 2,
          phoneNumber: "+1987654321",
          role: "employer",
          name: "Jane Smith",
          lastActive: "2024-01-15T16:20:00Z",
          totalInteractions: 8,
          jobsPosted: 2,
          paymentsTotal: 40,
          currentState: "idle",
          joinedAt: "2024-01-12T11:15:00Z",
          company: "TechCorp Inc.",
        },
        {
          id: 3,
          phoneNumber: "+1122334455",
          role: "employee",
          name: "Mike Johnson",
          lastActive: "2024-01-14T10:45:00Z",
          totalInteractions: 12,
          applicationsSubmitted: 2,
          paymentsTotal: 10,
          currentState: "viewing_job_details",
          joinedAt: "2024-01-08T14:20:00Z",
          preferredCategory: "Healthcare",
        },
        {
          id: 4,
          phoneNumber: "+1555666777",
          role: "employer",
          name: "Sarah Wilson",
          lastActive: "2024-01-13T09:30:00Z",
          totalInteractions: 6,
          jobsPosted: 1,
          paymentsTotal: 20,
          currentState: "posting_job",
          joinedAt: "2024-01-11T16:45:00Z",
          company: "Design Studio",
        },
        {
          id: 5,
          phoneNumber: "+1999888777",
          role: "employee",
          name: "Alex Brown",
          lastActive: "2024-01-12T18:15:00Z",
          totalInteractions: 20,
          applicationsSubmitted: 5,
          paymentsTotal: 25,
          currentState: "idle",
          joinedAt: "2024-01-05T10:30:00Z",
          preferredCategory: "Finance",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesFilter = filter === "all" || user.role === filter.slice(0, -1); // Remove 's' from 'employees'/'employers'
    const matchesSearch =
      (user.whatsappNumber || user.phoneNumber || "").includes(searchTerm) ||
      (user.name &&
        user.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.companyName &&
        user.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.company &&
        user.company.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getRoleBadge = (role) => {
    const styles = {
      employee: "bg-blue-100 text-blue-800",
      employer: "bg-green-100 text-green-800",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[role]}`}
      >
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
    );
  };

  const getStateBadge = (state) => {
    const stateLabels = {
      idle: "Idle",
      browsing_jobs: "Browsing Jobs",
      viewing_job_details: "Viewing Job",
      posting_job: "Posting Job",
      making_payment: "Making Payment",
      choosing_category: "Choosing Category",
    };

    const stateColors = {
      idle: "bg-gray-100 text-gray-800",
      browsing_jobs: "bg-blue-100 text-blue-800",
      viewing_job_details: "bg-purple-100 text-purple-800",
      posting_job: "bg-green-100 text-green-800",
      making_payment: "bg-yellow-100 text-yellow-800",
      choosing_category: "bg-indigo-100 text-indigo-800",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stateColors[state]}`}
      >
        {stateLabels[state] || state}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) return "Less than 1 hour ago";
    if (diffInHours < 24)
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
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
              User Management
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Monitor and manage all WhatsApp users interacting with your bot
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
                    onClick={fetchUsers}
                    className="mt-2 text-sm text-red-600 hover:text-red-500 underline"
                  >
                    Reload users
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex space-x-4">
            {[
              { key: "all", label: "All Users", count: users.length },
              {
                key: "employees",
                label: "Job Seekers",
                count: users.filter((u) => u.role === "employee").length,
              },
              {
                key: "employers",
                label: "Employers",
                count: users.filter((u) => u.role === "employer").length,
              },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === key
                    ? "bg-indigo-100 text-indigo-700 border-2 border-indigo-500"
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50"
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredUsers.map((user) => (
            <li key={user.id}>
              <div className="px-4 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {user.role === "employee" ? "👤" : "🏢"}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-sm font-medium text-gray-900">
                        {user.name || "Unknown User"}
                      </h3>
                      {getRoleBadge(user.role)}
                      {getStateBadge(user.currentState)}
                    </div>
                    <p className="text-sm text-gray-600">
                      {user.whatsappNumber || user.phoneNumber}
                    </p>
                    {(user.companyName || user.company) && (
                      <p className="text-xs text-gray-500">
                        {user.companyName || user.company}
                      </p>
                    )}
                    {user.preferredCategory && (
                      <p className="text-xs text-gray-500">
                        Interested in: {user.preferredCategory}
                      </p>
                    )}
                    <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                      <span>
                        Last active:{" "}
                        {getTimeAgo(
                          user.lastActive || user.updatedAt || user.createdAt
                        )}
                      </span>
                      <span>
                        Joined: {formatDate(user.joinedAt || user.createdAt)}
                      </span>
                      <span>{user.totalInteractions || 0} interactions</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right text-xs text-gray-500">
                    {user.role === "employee" ? (
                      <>
                        <div>{user.applicationsSubmitted} applications</div>
                        <div>${user.paymentsTotal} paid</div>
                      </>
                    ) : (
                      <>
                        <div>{user.jobsPosted} jobs posted</div>
                        <div>${user.paymentsTotal} paid</div>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setSelectedUser(user);
                      setShowModal(true);
                    }}
                    className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* User Details Modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {selectedUser.name || "Unknown User"}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {selectedUser.phoneNumber}
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-700">
                      Basic Information
                    </h4>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Role:</span>
                        <span className="text-sm">
                          {getRoleBadge(selectedUser.role)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">
                          Current State:
                        </span>
                        <span className="text-sm">
                          {getStateBadge(selectedUser.currentState)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Joined:</span>
                        <span className="text-sm text-gray-600">
                          {formatDate(selectedUser.joinedAt)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">
                          Last Active:
                        </span>
                        <span className="text-sm text-gray-600">
                          {formatDate(selectedUser.lastActive)}
                        </span>
                      </div>
                      {selectedUser.company && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">
                            Company:
                          </span>
                          <span className="text-sm text-gray-600">
                            {selectedUser.company}
                          </span>
                        </div>
                      )}
                      {selectedUser.preferredCategory && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">
                            Preferred Category:
                          </span>
                          <span className="text-sm text-gray-600">
                            {selectedUser.preferredCategory}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-700">
                      Activity Stats
                    </h4>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">
                          Total Interactions:
                        </span>
                        <span className="text-sm text-gray-600">
                          {selectedUser.totalInteractions}
                        </span>
                      </div>
                      {selectedUser.role === "employee" ? (
                        <>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-500">
                              Applications:
                            </span>
                            <span className="text-sm text-gray-600">
                              {selectedUser.applicationsSubmitted}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-500">
                              Jobs Posted:
                            </span>
                            <span className="text-sm text-gray-600">
                              {selectedUser.jobsPosted}
                            </span>
                          </div>
                        </>
                      )}
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">
                          Total Payments:
                        </span>
                        <span className="text-sm text-gray-600">
                          ${selectedUser.paymentsTotal}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-700">Quick Actions</h4>
                    <div className="mt-2 space-y-2">
                      <button className="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border">
                        View Conversation History
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border">
                        Send Direct Message
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border">
                        View Payment History
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
