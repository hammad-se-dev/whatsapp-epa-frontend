import { useState, useEffect } from "react";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, job_application, job_posting, successful, failed
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [dateRange, setDateRange] = useState("week"); // week, month, year, all

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await fetch("/api/admin/payments");
      if (response.ok) {
        const data = await response.json();
        setPayments(data);
      } else {
        // Mock data for development
        setPayments([
          {
            id: "pi_1234567890",
            amount: 500, // $5.00 in cents
            currency: "usd",
            status: "succeeded",
            type: "job_application",
            phoneNumber: "+1234567890",
            userName: "John Doe",
            jobTitle: "Software Engineer",
            jobId: "job_123",
            createdAt: "2024-01-15T14:30:00Z",
            paidAt: "2024-01-15T14:32:15Z",
            stripeChargeId: "ch_1234567890",
            description: "Job application fee",
          },
          {
            id: "pi_0987654321",
            amount: 2000, // $20.00 in cents
            currency: "usd",
            status: "succeeded",
            type: "job_posting",
            phoneNumber: "+1987654321",
            userName: "Jane Smith",
            jobTitle: "Marketing Manager",
            jobId: "job_456",
            createdAt: "2024-01-14T11:20:00Z",
            paidAt: "2024-01-14T11:22:45Z",
            stripeChargeId: "ch_0987654321",
            description: "Job posting fee",
          },
          {
            id: "pi_1122334455",
            amount: 500,
            currency: "usd",
            status: "succeeded",
            type: "job_application",
            phoneNumber: "+1122334455",
            userName: "Mike Johnson",
            jobTitle: "Data Analyst",
            jobId: "job_789",
            createdAt: "2024-01-13T16:45:00Z",
            paidAt: "2024-01-13T16:47:20Z",
            stripeChargeId: "ch_1122334455",
            description: "Job application fee",
          },
          {
            id: "pi_5566778899",
            amount: 2000,
            currency: "usd",
            status: "failed",
            type: "job_posting",
            phoneNumber: "+1555666777",
            userName: "Sarah Wilson",
            jobTitle: "UX Designer",
            jobId: "job_101",
            createdAt: "2024-01-12T09:15:00Z",
            paidAt: null,
            stripeChargeId: null,
            description: "Job posting fee",
            failureReason: "insufficient_funds",
          },
          {
            id: "pi_9988776655",
            amount: 500,
            currency: "usd",
            status: "succeeded",
            type: "job_application",
            phoneNumber: "+1999888777",
            userName: "Alex Brown",
            jobTitle: "Finance Analyst",
            jobId: "job_202",
            createdAt: "2024-01-11T13:30:00Z",
            paidAt: "2024-01-11T13:32:10Z",
            stripeChargeId: "ch_9988776655",
            description: "Job application fee",
          },
          {
            id: "pi_4433221100",
            amount: 500,
            currency: "usd",
            status: "succeeded",
            type: "job_application",
            phoneNumber: "+1443322110",
            userName: "Lisa Davis",
            jobTitle: "Graphic Designer",
            jobId: "job_303",
            createdAt: "2024-01-10T10:20:00Z",
            paidAt: "2024-01-10T10:22:30Z",
            stripeChargeId: "ch_4433221100",
            description: "Job application fee",
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching payments:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPayments = payments.filter((payment) => {
    const matchesFilter =
      filter === "all" || payment.type === filter || payment.status === filter;

    const matchesSearch =
      payment.phoneNumber.includes(searchTerm) ||
      (payment.userName &&
        payment.userName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      payment.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.id.toLowerCase().includes(searchTerm.toLowerCase());

    // Date range filter
    const paymentDate = new Date(payment.createdAt);
    const now = new Date();
    let withinDateRange = true;

    if (dateRange === "week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      withinDateRange = paymentDate >= weekAgo;
    } else if (dateRange === "month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      withinDateRange = paymentDate >= monthAgo;
    } else if (dateRange === "year") {
      const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      withinDateRange = paymentDate >= yearAgo;
    }

    return matchesFilter && matchesSearch && withinDateRange;
  });

  const getStatusBadge = (status) => {
    const styles = {
      succeeded: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800",
      pending: "bg-yellow-100 text-yellow-800",
      canceled: "bg-gray-100 text-gray-800",
    };

    const icons = {
      succeeded: "✅",
      failed: "❌",
      pending: "⏳",
      canceled: "❌",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}
      >
        <span className="mr-1">{icons[status]}</span>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const styles = {
      job_application: "bg-blue-100 text-blue-800",
      job_posting: "bg-purple-100 text-purple-800",
    };

    const labels = {
      job_application: "Application",
      job_posting: "Job Posting",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[type]}`}
      >
        {labels[type]}
      </span>
    );
  };

  const formatAmount = (amountInCents) => {
    return `$${(amountInCents / 100).toFixed(2)}`;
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

  const calculateTotals = () => {
    const successfulPayments = filteredPayments.filter(
      (p) => p.status === "succeeded"
    );
    const totalRevenue = successfulPayments.reduce(
      (sum, p) => sum + p.amount,
      0
    );
    const applicationFees = successfulPayments
      .filter((p) => p.type === "job_application")
      .reduce((sum, p) => sum + p.amount, 0);
    const postingFees = successfulPayments
      .filter((p) => p.type === "job_posting")
      .reduce((sum, p) => sum + p.amount, 0);

    return {
      totalRevenue: formatAmount(totalRevenue),
      applicationFees: formatAmount(applicationFees),
      postingFees: formatAmount(postingFees),
      successfulCount: successfulPayments.length,
      failedCount: filteredPayments.filter((p) => p.status === "failed").length,
    };
  };

  const totals = calculateTotals();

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
        <h1 className="text-2xl font-bold text-gray-900">Payment Management</h1>
        <p className="mt-1 text-sm text-gray-600">
          Monitor all Stripe transactions and payment activity
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
          <p className="text-2xl font-bold text-green-600">
            {totals.totalRevenue}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">
            Application Fees
          </h3>
          <p className="text-xl font-semibold text-blue-600">
            {totals.applicationFees}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Posting Fees</h3>
          <p className="text-xl font-semibold text-purple-600">
            {totals.postingFees}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Successful</h3>
          <p className="text-xl font-semibold text-green-600">
            {totals.successfulCount}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Failed</h3>
          <p className="text-xl font-semibold text-red-600">
            {totals.failedCount}
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All Payments", count: payments.length },
              {
                key: "job_application",
                label: "Applications",
                count: payments.filter((p) => p.type === "job_application")
                  .length,
              },
              {
                key: "job_posting",
                label: "Job Postings",
                count: payments.filter((p) => p.type === "job_posting").length,
              },
              {
                key: "succeeded",
                label: "Successful",
                count: payments.filter((p) => p.status === "succeeded").length,
              },
              {
                key: "failed",
                label: "Failed",
                count: payments.filter((p) => p.status === "failed").length,
              },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  filter === key
                    ? "bg-indigo-100 text-indigo-700 border-2 border-indigo-500"
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50"
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          <div className="flex space-x-4">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="year">Last Year</option>
              <option value="all">All Time</option>
            </select>

            <input
              type="text"
              placeholder="Search payments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Job
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {payment.id}
                      </div>
                      <div className="text-sm text-gray-500">
                        {getTypeBadge(payment.type)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {payment.userName || "Unknown User"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {payment.phoneNumber}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {payment.jobTitle}
                    </div>
                    <div className="text-sm text-gray-500">
                      ID: {payment.jobId}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatAmount(payment.amount)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {payment.currency.toUpperCase()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(payment.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(payment.createdAt)}
                    </div>
                    {payment.paidAt && (
                      <div className="text-sm text-gray-500">
                        Paid: {formatDate(payment.paidAt)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => {
                        setSelectedPayment(payment);
                        setShowModal(true);
                      }}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Details Modal */}
      {showModal && selectedPayment && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Payment Details
                </h3>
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
                      Transaction Info
                    </h4>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">
                          Payment ID:
                        </span>
                        <span className="text-sm text-gray-600 font-mono">
                          {selectedPayment.id}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Amount:</span>
                        <span className="text-sm text-gray-600 font-semibold">
                          {formatAmount(selectedPayment.amount)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Currency:</span>
                        <span className="text-sm text-gray-600">
                          {selectedPayment.currency.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Type:</span>
                        <span className="text-sm">
                          {getTypeBadge(selectedPayment.type)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Status:</span>
                        <span className="text-sm">
                          {getStatusBadge(selectedPayment.status)}
                        </span>
                      </div>
                      {selectedPayment.stripeChargeId && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">
                            Charge ID:
                          </span>
                          <span className="text-sm text-gray-600 font-mono">
                            {selectedPayment.stripeChargeId}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-700">
                      User & Job Info
                    </h4>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">User:</span>
                        <span className="text-sm text-gray-600">
                          {selectedPayment.userName || "Unknown"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Phone:</span>
                        <span className="text-sm text-gray-600">
                          {selectedPayment.phoneNumber}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Job:</span>
                        <span className="text-sm text-gray-600">
                          {selectedPayment.jobTitle}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Job ID:</span>
                        <span className="text-sm text-gray-600">
                          {selectedPayment.jobId}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Created:</span>
                        <span className="text-sm text-gray-600">
                          {formatDate(selectedPayment.createdAt)}
                        </span>
                      </div>
                      {selectedPayment.paidAt && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">
                            Paid At:
                          </span>
                          <span className="text-sm text-gray-600">
                            {formatDate(selectedPayment.paidAt)}
                          </span>
                        </div>
                      )}
                      {selectedPayment.failureReason && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">
                            Failure Reason:
                          </span>
                          <span className="text-sm text-red-600">
                            {selectedPayment.failureReason}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-700">Actions</h4>
                    <div className="mt-2 space-y-2">
                      <button className="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border">
                        View in Stripe Dashboard
                      </button>
                      <button className="w-full text-left px-3 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border">
                        Send Receipt to User
                      </button>
                      {selectedPayment.status === "failed" && (
                        <button className="w-full text-left px-3 py-2 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded border border-blue-200">
                          Retry Payment
                        </button>
                      )}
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
