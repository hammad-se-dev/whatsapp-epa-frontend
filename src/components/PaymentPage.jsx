import { useEffect, useRef, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";

// We'll load the Stripe key dynamically from the backend
let stripePromise = null;

export default function PaymentPage() {
  const [stripe, setStripe] = useState(null);
  const [elements, setElements] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState(null);
  const cardElementRef = useRef(null);

  useEffect(() => {
    const initializeStripeAndPayment = async () => {
      try {
        // Get URL parameters first
        const params = new URLSearchParams(window.location.search);
        const clientSecretFromUrl = params.get("pi");

        if (!clientSecretFromUrl) {
          setError("Invalid payment link. Please try again from WhatsApp.");
          return;
        }

        setClientSecret(clientSecretFromUrl);
        console.log("Client secret from URL:", clientSecretFromUrl);

        // Fetch Stripe public key from backend
        const response = await fetch("/api/stripe/public-key");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(
          "Stripe public key received:",
          data.publishableKey?.substring(0, 20) + "..."
        );

        // Initialize Stripe with the fetched key
        stripePromise = loadStripe(data.publishableKey);
        const stripeInstance = await stripePromise;

        if (!stripeInstance) {
          throw new Error("Failed to initialize Stripe");
        }

        const elementsInstance = stripeInstance.elements();
        setStripe(stripeInstance);
        setElements(elementsInstance);

        const card = elementsInstance.create("card", {
          style: {
            base: {
              fontSize: "16px",
              color: "#424770",
              "::placeholder": {
                color: "#aab7c4",
              },
            },
            invalid: {
              color: "#9e2146",
            },
          },
        });

        card.mount("#card-element");
        card.on("change", ({ error }) => setError(error ? error.message : ""));
        cardElementRef.current = card;

        console.log("Stripe initialized successfully");
      } catch (error) {
        console.error("Error loading Stripe:", error);
        setError(`Failed to load payment system: ${error.message}`);
      }
    };

    initializeStripeAndPayment();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!stripe || !clientSecret) {
      setError("Payment system not ready. Please try again.");
      setLoading(false);
      return;
    }

    console.log("Processing payment with client secret:", clientSecret);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElementRef.current,
          },
        }
      );

      setLoading(false);

      if (error) {
        console.error("Payment error:", error);
        setError(error.message);
      } else {
        console.log("Payment successful:", paymentIntent);

        // Update payment status in backend
        try {
          const params = new URLSearchParams(window.location.search);
          const type = params.get("type");
          const amount = params.get("amount");

          // Extract payment intent ID from client secret
          // Client secret format: pi_xxx_secret_xxx
          const paymentIntentId = clientSecret.split("_secret_")[0];
          console.log("🔍 Client Secret:", clientSecret);
          console.log("🔍 Extracted Payment Intent ID:", paymentIntentId);

          const response = await fetch(
            `/api/stripe/direct-pay?pi=${paymentIntentId}&type=${type}&amount=${amount}`,
            {
              method: "GET",
            }
          );

          const result = await response.json();
          console.log("Backend update result:", result);

          if (!result.success) {
            console.error("Failed to update payment status:", result.error);
            setError(
              "Payment processed but status update failed. Please contact support."
            );
            return;
          }
        } catch (backendError) {
          console.error("Backend update error:", backendError);
          setError(
            "Payment processed but status update failed. Please contact support."
          );
          return;
        }

        const params = new URLSearchParams(window.location.search);
        const type = params.get("type");
        const amount = params.get("amount");

        const isJobPosting = type === "job_posting" || amount === "2000";
        const successMessage = isJobPosting
          ? "Payment successful! ✅ Your job posting has been submitted for review. Return to WhatsApp for confirmation."
          : "Payment successful! ✅ Your job application has been submitted. Return to WhatsApp for confirmation.";

        setSuccess(successMessage);
        setTimeout(() => goBackToWhatsApp(), 3000);
      }
    } catch (err) {
      console.error("Payment processing error:", err);
      setError("Payment processing failed. Please try again.");
      setLoading(false);
    }
  };

  const goBackToWhatsApp = () => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile =
      /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/.test(userAgent);
    if (isMobile) {
      window.location.href = "https://wa.me/your_whatsapp_number";
    } else {
      alert("Please return to your WhatsApp chat to continue.");
    }
  };

  const params = new URLSearchParams(window.location.search);
  const amount = params.get("amount");
  const type = params.get("type");
  const jobTitle = params.get("title");
  const companyName = params.get("company");
  const paymentAmount =
    type === "job_posting" || amount === "2000" ? "$20.00" : "$5.00";
  const paymentDescription =
    type === "job_posting" || amount === "2000"
      ? "Job Posting Fee"
      : "Job Application Fee";

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <div style={styles.icon}>📱</div>
        <h1 style={styles.heading}>Complete Payment</h1>
        <p style={styles.subtitle}>Secure payment powered by Stripe</p>

        <div style={styles.detailsBox}>
          {jobTitle && companyName && (
            <div style={styles.jobInfo}>
              <div style={styles.jobTitle}>{jobTitle}</div>
              <div style={styles.companyName}>{companyName}</div>
            </div>
          )}
          <div style={styles.amount}>{paymentAmount}</div>
          <div style={styles.description}>{paymentDescription}</div>

          {/* Debug information - remove in production */}
          {window.location.hostname === "localhost" && (
            <div
              style={{
                marginTop: 16,
                padding: 8,
                background: "#f0f0f0",
                borderRadius: 4,
                fontSize: 12,
              }}
            >
              <strong>Debug Info:</strong>
              <br />
              Client Secret: {clientSecret ? "✅ Loaded" : "❌ Missing"}
              <br />
              Stripe: {stripe ? "✅ Ready" : "❌ Not Ready"}
              <br />
              Type: {type}
              <br />
              Amount: {amount}
              <br />
              Job Title: {jobTitle || "Not provided"}
              <br />
              Company: {companyName || "Not provided"}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div id="card-element" style={styles.cardElement}></div>
          <button
            type="submit"
            style={styles.submitBtn}
            disabled={loading || !stripe}
          >
            {loading ? "Processing..." : "Complete Payment"}
          </button>
          {error && <div style={styles.error}>{error}</div>}
          {success && <div style={styles.success}>{success}</div>}
        </form>

        <div style={styles.note}>
          🔒 Your payment is secured with 256-bit SSL encryption. We don't store
          your card details.
        </div>

        <button onClick={goBackToWhatsApp} style={styles.backBtn}>
          ← Back to WhatsApp Chat
        </button>
      </div>
    </div>
  );
}

const styles = {
  body: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  container: {
    background: "white",
    borderRadius: 16,
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    maxWidth: 400,
    width: "100%",
    padding: 32,
    textAlign: "center",
    opacity: 1,
    transform: "translateY(0)",
    transition: "all 0.5s ease",
  },
  icon: {
    background: "#25D366",
    width: 48,
    height: 48,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 24,
    color: "#fff",
    margin: "0 auto 16px",
  },
  heading: { color: "#333", marginBottom: 8, fontSize: 24 },
  subtitle: { color: "#666", marginBottom: 32, fontSize: 16 },
  detailsBox: {
    background: "#f8f9fa",
    borderRadius: 12,
    padding: 24,
    marginBottom: 32,
  },
  jobInfo: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottom: "1px solid #e9ecef",
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  companyName: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
  amount: { fontSize: 32, fontWeight: "bold", color: "#333", marginBottom: 8 },
  description: { color: "#666", fontSize: 14 },
  cardElement: {
    background: "#f8f9fa",
    padding: 16,
    borderRadius: 8,
    border: "1px solid #e9ecef",
    marginBottom: 16,
  },
  submitBtn: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    padding: "16px 32px",
    borderRadius: 8,
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
    width: "100%",
  },
  error: { color: "#e74c3c", marginTop: 16, fontSize: 14 },
  success: { color: "#27ae60", marginTop: 16, fontSize: 14 },
  note: {
    background: "#e8f5e8",
    border: "1px solid #c8e6c9",
    borderRadius: 8,
    padding: 12,
    marginTop: 20,
    fontSize: 12,
    color: "#2e7d32",
  },
  backBtn: {
    marginTop: 20,
    color: "#25D366",
    background: "transparent",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
  },
};
