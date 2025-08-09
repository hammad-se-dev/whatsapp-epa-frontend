import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PaymentPage from "./components/PaymentPage";
import PaymentTest from "./components/PaymentTest";
import TailwindTest from "./components/TailwindTest";
import AdminLayout from "./components/AdminLayout";
import Dashboard from "./pages/Dashboard";
import JobManagement from "./pages/JobManagement";
import UserManagement from "./pages/UserManagement";
import Payments from "./pages/Payments";
import Conversations from "./pages/Conversations";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <Router>
      <Routes>
        {/* Payment Routes */}
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/test" element={<PaymentTest />} />
        <Route path="/tailwind-test" element={<TailwindTest />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="jobs" element={<JobManagement />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="payments" element={<Payments />} />
          <Route path="conversations" element={<Conversations />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>

        {/* Default route */}
        <Route path="/" element={<PaymentTest />} />
      </Routes>
    </Router>
  );
}

export default App;
