import { useState } from "react";

export default function PaymentTest() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const clearMessages = () => {
    setResult("");
    setError("");
  };

  const testJobApplicationPayment = async () => {
    setLoading(true);
    clearMessages();

    try {
      console.log("Testing job application payment...");
      
      // First, let's create some test data
      const testJobData = {
        jobId: "676156c3f2b4d8a123456789", // Use a valid ObjectId format
        userId: "676156c3f2b4d8a987654321", // Use a valid ObjectId format
        amount: 500, // $5.00
      };
      
      console.log("Sending data:", testJobData);
      
      const response = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(testJobData),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        const errorData = await response.text();
        console.error("API Error:", errorData);
        setError(`API Error (${response.status}): ${errorData}`);
        return;
      }

      const data = await response.json();
      console.log("Response data:", data);

      if (data.clientSecret) {
        const paymentUrl = `/payment?pi=${data.clientSecret}&amount=500&type=job_application`;
        console.log("Redirecting to:", paymentUrl);
        setResult(`Success! Client secret received. Redirecting to payment page...`);
        
        // Small delay to show success message
        setTimeout(() => {
          window.location.href = paymentUrl;
        }, 1000);
      } else {
        setError("Error: No client secret received - " + JSON.stringify(data));
      }
    } catch (error) {
      console.error("Request error:", error);
      setError("Network Error: " + error.message + " - Make sure your server is running on port 3001");
    } finally {
      setLoading(false);
    }
  };

  const testJobPostingPayment = async () => {
    setLoading(true);
    clearMessages();

    try {
      console.log("Testing job posting payment...");
      
      const testJobData = {
        userId: "676156c3f2b4d8a987654321", // Use a valid ObjectId format
        amount: 2000, // $20.00
      };
      
      console.log("Sending data:", testJobData);
      
      const response = await fetch("/api/stripe/create-job-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(testJobData),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        const errorData = await response.text();
        console.error("API Error:", errorData);
        setError(`API Error (${response.status}): ${errorData}`);
        return;
      }

      const data = await response.json();
      console.log("Response data:", data);

      if (data.clientSecret) {
        const paymentUrl = `/payment?pi=${data.clientSecret}&amount=2000&type=job_posting`;
        console.log("Redirecting to:", paymentUrl);
        setResult(`Success! Client secret received. Redirecting to payment page...`);
        
        // Small delay to show success message
        setTimeout(() => {
          window.location.href = paymentUrl;
        }, 1000);
      } else {
        setError("Error: No client secret received - " + JSON.stringify(data));
      }
    } catch (error) {
      console.error("Request error:", error);
      setError("Network Error: " + error.message + " - Make sure your server is running on port 3001");
    } finally {
      setLoading(false);
    }
  };

  const testBackendConnection = async () => {
    setLoading(true);
    clearMessages();

    try {
      const response = await fetch("/api/test", {
        method: "GET",
      });

      if (response.ok) {
        const data = await response.text();
        setResult("Backend connection successful: " + data);
      } else {
        setError(`Backend connection failed: ${response.status}`);
      }
    } catch (error) {
      setError("Backend connection error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
        <h1 className="text-2xl font-bold text-blue-800 mb-2">Payment Test Dashboard</h1>
        <p className="text-blue-700">Use these buttons to test your payment flows</p>
      </div>

      {/* Test Buttons */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <button
          onClick={testBackendConnection}
          disabled={loading}
          className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Testing..." : "Test Backend Connection"}
        </button>

        <button
          onClick={testJobApplicationPayment}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Loading..." : "Test Job Application ($5)"}
        </button>

        <button
          onClick={testJobPostingPayment}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Loading..." : "Test Job Posting ($20)"}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <h3 className="font-medium text-green-800 mb-2">✅ Success:</h3>
          <p className="text-green-700">{result}</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <h3 className="font-medium text-red-800 mb-2">❌ Error:</h3>
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="font-bold text-gray-800 mb-4">📋 Testing Instructions:</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-700 mb-2">1. Prerequisites:</h4>
            <ul className="text-sm text-gray-600 space-y-1 ml-4">
              <li>• Backend server running on port 3001</li>
              <li>• Frontend running on port 5173</li>
              <li>• MongoDB connected</li>
              <li>• Stripe keys configured in .env</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">2. Test Flow:</h4>
            <ul className="text-sm text-gray-600 space-y-1 ml-4">
              <li>• Click "Test Backend Connection" first</li>
              <li>• Click one of the payment test buttons</li>
              <li>• You'll be redirected to the payment page</li>
              <li>• Use Stripe test card: <code className="bg-gray-200 px-1">4242 4242 4242 4242</code></li>
              <li>• Any future expiry date and any 3-digit CVC</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">3. Common Issues:</h4>
            <ul className="text-sm text-gray-600 space-y-1 ml-4">
              <li>• Check browser console for detailed errors</li>
              <li>• Verify API endpoints exist in your backend</li>
              <li>• Ensure CORS is configured for localhost:5173</li>
              <li>• Check that test data (users, jobs) exist in your database</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}