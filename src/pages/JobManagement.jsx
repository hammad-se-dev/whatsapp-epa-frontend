import { useState, useEffect } from "react";
import { jobsApi } from "../services/api";

export default function JobManagement() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, pending, approved, rejected
  const [selectedJob, setSelectedJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await jobsApi.getJobs();
      setJobs(data.jobs || data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setError("Failed to load jobs");

      // Mock data fallback for development
      setJobs([
        {
          id: 1,
          title: "Senior Software Engineer",
          company: "TechCorp Inc.",
          category: "Technology",
          salary: "$80,000 - $120,000",
          location: "Remote",
          status: "pending_approval",
          postedBy: "+1234567890",
          postedAt: "2024-01-15T10:30:00Z",
          description:
            "We are looking for an experienced software engineer to join our team...",
          requirements: [
            "5+ years experience",
            "React/Node.js",
            "Team leadership",
          ],
          applications: 12,
        },
        {
          id: 2,
          title: "Marketing Manager",
          company: "Growth Solutions",
          category: "Marketing",
          salary: "$60,000 - $80,000",
          location: "New York, NY",
          status: "approved",
          postedBy: "+1987654321",
          postedAt: "2024-01-14T14:20:00Z",
          description: "Lead our marketing initiatives and drive growth...",
          requirements: [
            "3+ years marketing experience",
            "Digital marketing",
            "Analytics",
          ],
          applications: 28,
        },
        {
          id: 3,
          title: "Data Analyst",
          company: "Analytics Pro",
          category: "Technology",
          salary: "$55,000 - $70,000",
          location: "San Francisco, CA",
          status: "approved",
          postedBy: "+1122334455",
          postedAt: "2024-01-13T09:15:00Z",
          description: "Analyze data to provide business insights...",
          requirements: ["SQL expertise", "Python/R", "Statistical analysis"],
          applications: 19,
        },
        {
          id: 4,
          title: "UX Designer",
          company: "Design Studio",
          category: "Design",
          salary: "$65,000 - $85,000",
          location: "Austin, TX",
          status: "pending_approval",
          postedBy: "+1555666777",
          postedAt: "2024-01-12T16:45:00Z",
          description: "Create amazing user experiences for our products...",
          requirements: ["Figma/Sketch", "User research", "Prototyping"],
          applications: 7,
        },
        {
          id: 5,
          title: "Sales Representative",
          company: "SalesPro LLC",
          category: "Sales",
          salary: "$45,000 - $65,000 + Commission",
          location: "Chicago, IL",
          status: "rejected",
          postedBy: "+1999888777",
          postedAt: "2024-01-11T11:30:00Z",
          description: "Drive sales and build client relationships...",
          requirements: [
            "Sales experience",
            "CRM systems",
            "Communication skills",
          ],
          applications: 3,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleJobAction = async (jobId, action) => {
    try {
      setActionLoading(jobId);
      setError(null);

      if (action === "approve") {
        await jobsApi.approveJob(jobId);
      } else if (action === "reject") {
        await jobsApi.rejectJob(
          jobId,
          "",
          "Job did not meet posting guidelines"
        );
      }

      // Update job status locally
      setJobs(
        jobs.map((job) =>
          (job.id || job._id) === jobId
            ? {
                ...job,
                status: action === "approve" ? "live" : "rejected",
              }
            : job
        )
      );
      setShowModal(false);
      setSelectedJob(null);
    } catch (error) {
      console.error("Error updating job:", error);
      setError(`Failed to ${action} job`);

      // Still update locally for development purposes
      setJobs(
        jobs.map((job) =>
          (job.id || job._id) === jobId
            ? {
                ...job,
                status: action === "approve" ? "live" : "rejected",
              }
            : job
        )
      );
      setShowModal(false);
      setSelectedJob(null);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    if (filter === "all") return true;
    if (filter === "pending") return job.status === "pending_approval";
    if (filter === "approved")
      return job.status === "approved" || job.status === "live";
    if (filter === "rejected") return job.status === "rejected";
    return true;
  });

  const getStatusBadge = (status) => {
    const styles = {
      pending_approval: "bg-yellow-100 text-yellow-800",
      approved: "bg-green-100 text-green-800",
      live: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
    };

    const labels = {
      pending_approval: "Pending",
      approved: "Approved",
      live: "Live",
      rejected: "Rejected",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}
      >
        {labels[status]}
      </span>
    );
  };

  const getPaymentStatusBadge = (paymentStatus) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-800",
      completed: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800",
    };

    const labels = {
      pending: "Payment Pending",
      completed: "Paid",
      failed: "Payment Failed",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          styles[paymentStatus] || styles.pending
        }`}
      >
        {labels[paymentStatus] || labels.pending}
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
            <h1 className="text-2xl font-bold text-gray-900">Job Management</h1>
            <p className="mt-1 text-sm text-gray-600">
              Review and manage job postings from employers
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
                    onClick={fetchJobs}
                    className="mt-2 text-sm text-red-600 hover:text-red-500 underline"
                  >
                    Reload jobs
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex space-x-4">
          {[
            { key: "all", label: "All Jobs", count: jobs.length },
            {
              key: "pending",
              label: "Pending",
              count: jobs.filter((j) => j.status === "pending_approval").length,
            },
            {
              key: "approved",
              label: "Approved",
              count: jobs.filter(
                (j) => j.status === "approved" || j.status === "live"
              ).length,
            },
            {
              key: "rejected",
              label: "Rejected",
              count: jobs.filter((j) => j.status === "rejected").length,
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
      </div>

      {/* Jobs Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredJobs.map((job) => (
            <li key={job.id}>
              <div className="px-4 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-medium text-gray-900">
                        {job.title}
                      </h3>
                      {getStatusBadge(job.status)}
                    </div>
                    <p className="text-sm text-gray-600">
                      {job.company} • {job.category}
                    </p>
                    <p className="text-sm text-gray-500">
                      {job.salary} • {job.location}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <span>Posted: {formatDate(job.postedAt)}</span>
                      <span>By: {job.postedBy}</span>
                      <span>{job.applications} applications</span>
                    </div>
                    <div className="flex items-center space-x-2 mt-2">
                      {getPaymentStatusBadge(job.paymentStatus)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setShowModal(true);
                    }}
                    className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                  >
                    View Details
                  </button>
                  {job.status === "pending_approval" && (
                    <>
                      <button
                        onClick={() =>
                          handleJobAction(job.id || job._id, "approve")
                        }
                        disabled={actionLoading === (job.id || job._id)}
                        className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-3 py-1 rounded text-sm font-medium"
                      >
                        {actionLoading === (job.id || job._id)
                          ? "..."
                          : "Approve"}
                      </button>
                      <button
                        onClick={() =>
                          handleJobAction(job.id || job._id, "reject")
                        }
                        disabled={actionLoading === (job.id || job._id)}
                        className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-3 py-1 rounded text-sm font-medium"
                      >
                        {actionLoading === (job.id || job._id)
                          ? "..."
                          : "Reject"}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Job Details Modal */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedJob.title}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-700">Company</h4>
                  <p className="text-gray-600">{selectedJob.company}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">Salary</h4>
                  <p className="text-gray-600">{selectedJob.salary}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">Location</h4>
                  <p className="text-gray-600">{selectedJob.location}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">Description</h4>
                  <p className="text-gray-600">{selectedJob.description}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">Requirements</h4>
                  <ul className="list-disc list-inside text-gray-600">
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <div>
                    <p className="text-sm text-gray-500">
                      Status: {getStatusBadge(selectedJob.status)}
                    </p>
                    <p className="text-sm text-gray-500">
                      Payment:{" "}
                      {getPaymentStatusBadge(selectedJob.paymentStatus)}
                    </p>
                    <p className="text-sm text-gray-500">
                      Applications: {selectedJob.applications}
                    </p>
                  </div>

                  {selectedJob.status === "pending_approval" && (
                    <div className="space-x-2">
                      <button
                        onClick={() =>
                          handleJobAction(
                            selectedJob.id || selectedJob._id,
                            "approve"
                          )
                        }
                        disabled={
                          actionLoading === (selectedJob.id || selectedJob._id)
                        }
                        className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-4 py-2 rounded text-sm font-medium"
                      >
                        {actionLoading === (selectedJob.id || selectedJob._id)
                          ? "Approving..."
                          : "Approve Job"}
                      </button>
                      <button
                        onClick={() =>
                          handleJobAction(
                            selectedJob.id || selectedJob._id,
                            "reject"
                          )
                        }
                        disabled={
                          actionLoading === (selectedJob.id || selectedJob._id)
                        }
                        className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-4 py-2 rounded text-sm font-medium"
                      >
                        {actionLoading === (selectedJob.id || selectedJob._id)
                          ? "Rejecting..."
                          : "Reject Job"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
