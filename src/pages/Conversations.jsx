import { useState, useEffect } from "react";

export default function Conversations() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const response = await fetch("/api/admin/conversations");
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      } else {
        // Mock data for development
        setConversations([
          {
            id: 1,
            phoneNumber: "+1234567890",
            userName: "John Doe",
            role: "employee",
            status: "active",
            lastMessage: "I want to apply for the Software Engineer position",
            lastMessageTime: "2024-01-15T14:30:00Z",
            totalMessages: 12,
            currentState: "viewing_job_details",
            startedAt: "2024-01-15T14:00:00Z",
            messages: [
              {
                id: 1,
                sender: "user",
                content: "Hi",
                timestamp: "2024-01-15T14:00:00Z",
              },
              {
                id: 2,
                sender: "bot",
                content:
                  "Hello! Welcome to our job portal. Are you looking for a job (Employee) or posting a job (Employer)?",
                timestamp: "2024-01-15T14:00:15Z",
              },
              {
                id: 3,
                sender: "user",
                content: "Employee",
                timestamp: "2024-01-15T14:01:00Z",
              },
              {
                id: 4,
                sender: "bot",
                content:
                  "Great! What type of job are you looking for?\n1. Technology\n2. Healthcare\n3. Finance\n4. Marketing\n5. Other",
                timestamp: "2024-01-15T14:01:10Z",
              },
              {
                id: 5,
                sender: "user",
                content: "1",
                timestamp: "2024-01-15T14:02:00Z",
              },
              {
                id: 6,
                sender: "bot",
                content:
                  'Here are the available Technology jobs:\n\n1. Software Engineer - TechCorp Inc. ($80k-120k)\n2. Data Analyst - Analytics Pro ($55k-70k)\n\nType the number to view details or "apply" to apply.',
                timestamp: "2024-01-15T14:02:20Z",
              },
              {
                id: 7,
                sender: "user",
                content: "1",
                timestamp: "2024-01-15T14:05:00Z",
              },
              {
                id: 8,
                sender: "bot",
                content:
                  '📋 **Software Engineer - TechCorp Inc.**\n\n💰 Salary: $80,000 - $120,000\n📍 Location: Remote\n\n**Description:**\nWe are looking for an experienced software engineer...\n\n**Requirements:**\n• 5+ years experience\n• React/Node.js\n• Team leadership\n\nType "apply" to apply for this job (fee: $5)',
                timestamp: "2024-01-15T14:05:15Z",
              },
              {
                id: 9,
                sender: "user",
                content: "apply",
                timestamp: "2024-01-15T14:10:00Z",
              },
              {
                id: 10,
                sender: "bot",
                content:
                  "Perfect! To complete your application, please pay the $5 application fee. Click this link to pay securely:",
                timestamp: "2024-01-15T14:10:10Z",
              },
              {
                id: 11,
                sender: "user",
                content: "I want to apply for the Software Engineer position",
                timestamp: "2024-01-15T14:30:00Z",
              },
              {
                id: 12,
                sender: "bot",
                content:
                  "You already started the application process. Please complete the payment using the link I sent above.",
                timestamp: "2024-01-15T14:30:15Z",
              },
            ],
          },
          {
            id: 2,
            phoneNumber: "+1987654321",
            userName: "Jane Smith",
            role: "employer",
            status: "completed",
            lastMessage: "Thank you! I'll wait for approval.",
            lastMessageTime: "2024-01-14T16:45:00Z",
            totalMessages: 18,
            currentState: "waiting_approval",
            startedAt: "2024-01-14T15:30:00Z",
            messages: [
              {
                id: 1,
                sender: "user",
                content: "Hello",
                timestamp: "2024-01-14T15:30:00Z",
              },
              {
                id: 2,
                sender: "bot",
                content:
                  "Hello! Welcome to our job portal. Are you looking for a job (Employee) or posting a job (Employer)?",
                timestamp: "2024-01-14T15:30:10Z",
              },
              {
                id: 3,
                sender: "user",
                content: "Employer",
                timestamp: "2024-01-14T15:31:00Z",
              },
              {
                id: 4,
                sender: "bot",
                content:
                  "Great! I'll help you post a job. Let's start with the job title. What position are you hiring for?",
                timestamp: "2024-01-14T15:31:15Z",
              },
              {
                id: 5,
                sender: "user",
                content: "Marketing Manager",
                timestamp: "2024-01-14T15:32:00Z",
              },
              {
                id: 6,
                sender: "bot",
                content: "What's your company name?",
                timestamp: "2024-01-14T15:32:10Z",
              },
              {
                id: 7,
                sender: "user",
                content: "Growth Solutions",
                timestamp: "2024-01-14T15:33:00Z",
              },
              {
                id: 8,
                sender: "bot",
                content: "What's the salary range?",
                timestamp: "2024-01-14T15:33:10Z",
              },
              {
                id: 9,
                sender: "user",
                content: "$60,000 - $80,000",
                timestamp: "2024-01-14T15:34:00Z",
              },
              {
                id: 10,
                sender: "bot",
                content: "Where is this position located?",
                timestamp: "2024-01-14T15:34:10Z",
              },
              {
                id: 11,
                sender: "user",
                content: "New York, NY",
                timestamp: "2024-01-14T15:35:00Z",
              },
              {
                id: 12,
                sender: "bot",
                content: "Please provide a job description:",
                timestamp: "2024-01-14T15:35:10Z",
              },
              {
                id: 13,
                sender: "user",
                content:
                  "Lead our marketing initiatives and drive growth strategies for our expanding business.",
                timestamp: "2024-01-14T15:36:00Z",
              },
              {
                id: 14,
                sender: "bot",
                content: "What are the key requirements for this role?",
                timestamp: "2024-01-14T15:36:10Z",
              },
              {
                id: 15,
                sender: "user",
                content:
                  "3+ years marketing experience, digital marketing skills, analytics experience",
                timestamp: "2024-01-14T15:37:00Z",
              },
              {
                id: 16,
                sender: "bot",
                content:
                  "✅ Job details collected! To post your job, please pay the $20 posting fee. Your job will be reviewed and approved within 24 hours. Click to pay:",
                timestamp: "2024-01-14T15:37:20Z",
              },
              {
                id: 17,
                sender: "user",
                content: "Payment completed",
                timestamp: "2024-01-14T16:40:00Z",
              },
              {
                id: 18,
                sender: "bot",
                content:
                  "Payment received! Your job posting has been submitted for review. You'll be notified once it's approved. Thank you!",
                timestamp: "2024-01-14T16:40:15Z",
              },
              {
                id: 19,
                sender: "user",
                content: "Thank you! I'll wait for approval.",
                timestamp: "2024-01-14T16:45:00Z",
              },
            ],
          },
          {
            id: 3,
            phoneNumber: "+1555666777",
            userName: "Mike Johnson",
            role: "employee",
            status: "active",
            lastMessage: "Hi, I'm looking for healthcare jobs",
            lastMessageTime: "2024-01-13T10:15:00Z",
            totalMessages: 8,
            currentState: "browsing_jobs",
            startedAt: "2024-01-13T10:00:00Z",
            messages: [
              {
                id: 1,
                sender: "user",
                content: "Hi",
                timestamp: "2024-01-13T10:00:00Z",
              },
              {
                id: 2,
                sender: "bot",
                content:
                  "Hello! Welcome to our job portal. Are you looking for a job (Employee) or posting a job (Employer)?",
                timestamp: "2024-01-13T10:00:10Z",
              },
              {
                id: 3,
                sender: "user",
                content: "Employee",
                timestamp: "2024-01-13T10:01:00Z",
              },
              {
                id: 4,
                sender: "bot",
                content:
                  "Great! What type of job are you looking for?\n1. Technology\n2. Healthcare\n3. Finance\n4. Marketing\n5. Other",
                timestamp: "2024-01-13T10:01:15Z",
              },
              {
                id: 5,
                sender: "user",
                content: "2",
                timestamp: "2024-01-13T10:02:00Z",
              },
              {
                id: 6,
                sender: "bot",
                content:
                  "I'm sorry, there are currently no healthcare jobs available. Would you like to:\n1. Check other categories\n2. Get notified when healthcare jobs are posted\n3. Browse all available jobs",
                timestamp: "2024-01-13T10:02:20Z",
              },
              {
                id: 7,
                sender: "user",
                content: "2",
                timestamp: "2024-01-13T10:05:00Z",
              },
              {
                id: 8,
                sender: "bot",
                content:
                  "Perfect! I'll notify you when new healthcare jobs are posted. Is there anything else I can help you with?",
                timestamp: "2024-01-13T10:05:15Z",
              },
              {
                id: 9,
                sender: "user",
                content: "Hi, I'm looking for healthcare jobs",
                timestamp: "2024-01-13T10:15:00Z",
              },
            ],
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredConversations = conversations.filter((conv) => {
    const matchesFilter = filter === "all" || conv.status === filter;
    const matchesSearch =
      conv.phoneNumber.includes(searchTerm) ||
      (conv.userName &&
        conv.userName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    const styles = {
      active: "bg-green-100 text-green-800",
      completed: "bg-blue-100 text-blue-800",
      idle: "bg-gray-100 text-gray-800",
    };

    const icons = {
      active: "🟢",
      completed: "✅",
      idle: "⚪",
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

  const getRoleBadge = (role) => {
    const styles = {
      employee: "bg-blue-100 text-blue-800",
      employer: "bg-purple-100 text-purple-800",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[role]}`}
      >
        {role === "employee" ? "👤" : "🏢"}{" "}
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          WhatsApp Conversations
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Monitor and review all WhatsApp bot conversations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Conversations List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow overflow-hidden">
          {/* Filters */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex flex-col space-y-3">
              <div className="flex space-x-2">
                {[
                  { key: "all", label: "All", count: conversations.length },
                  {
                    key: "active",
                    label: "Active",
                    count: conversations.filter((c) => c.status === "active")
                      .length,
                  },
                  {
                    key: "completed",
                    label: "Completed",
                    count: conversations.filter((c) => c.status === "completed")
                      .length,
                  },
                ].map(({ key, label, count }) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      filter === key
                        ? "bg-whatsapp-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {label} ({count})
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-whatsapp-500 focus:border-whatsapp-500"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="overflow-y-auto h-full">
            <ul className="divide-y divide-gray-200">
              {filteredConversations.map((conversation) => (
                <li
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedConversation?.id === conversation.id
                      ? "bg-whatsapp-50 border-r-4 border-whatsapp-500"
                      : ""
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-whatsapp-500 flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {conversation.role === "employee" ? "👤" : "🏢"}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {conversation.userName || "Unknown User"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {getTimeAgo(conversation.lastMessageTime)}
                        </p>
                      </div>
                      <p className="text-xs text-gray-600">
                        {conversation.phoneNumber}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        {getRoleBadge(conversation.role)}
                        {getStatusBadge(conversation.status)}
                      </div>
                      <p className="text-sm text-gray-600 truncate mt-1">
                        {conversation.lastMessage}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {conversation.totalMessages} messages •{" "}
                        {conversation.currentState.replace("_", " ")}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Conversation View */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow overflow-hidden">
          {selectedConversation ? (
            <div className="h-full flex flex-col">
              {/* Conversation Header */}
              <div className="p-4 border-b border-gray-200 bg-whatsapp-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-whatsapp-500 flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {selectedConversation.role === "employee" ? "👤" : "🏢"}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {selectedConversation.userName || "Unknown User"}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {selectedConversation.phoneNumber}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getRoleBadge(selectedConversation.role)}
                    {getStatusBadge(selectedConversation.status)}
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  Started: {formatDate(selectedConversation.startedAt)} •
                  Current state:{" "}
                  {selectedConversation.currentState.replace("_", " ")} •
                  {selectedConversation.totalMessages} messages
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {selectedConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    } animate-message-in`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === "user"
                          ? "bg-whatsapp-500 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">
                        {message.content}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender === "user"
                            ? "text-whatsapp-100"
                            : "text-gray-500"
                        }`}
                      >
                        {formatDate(message.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Conversation Actions */}
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <div className="flex space-x-2">
                  <button className="flex-1 bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Send Direct Message
                  </button>
                  <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Reset Conversation
                  </button>
                  <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    View User Profile
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-lg font-medium">Select a conversation</h3>
                <p className="text-sm">
                  Choose a conversation from the list to view the chat history
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
