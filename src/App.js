import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import VerifyOtp from "./pages/VerifyOtp";
import Dashboard from "./pages/Dashboard";
import AddCustomer from "./pages/AddCustomer";
import EditCustomer from "./pages/EditCustomer";
import ViewCustomer from "./pages/ViewCustomer";
import CustomerList from "./pages/CustomerList";

import AllTickets from "./pages/AllTickets";
import CreateTicket from "./pages/CreateTicket";
import AllFeedback from "./pages/AllFeedback";
import CreateFeedback from "./pages/CreateFeedback";

import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/custom.css";

/* ================= AUTH ================= */

const isLoggedIn = () => !!localStorage.getItem("token");

const PrivateRoute = ({ children }) =>
  isLoggedIn() ? children : <Navigate to="/" replace />;

const PublicRoute = ({ children }) =>
  isLoggedIn() ? <Navigate to="/dashboard" replace /> : children;

/* ================= APP ================= */

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/verify-otp" element={<PublicRoute><VerifyOtp /></PublicRoute>} />

        {/* PROTECTED */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/add" element={<PrivateRoute><AddCustomer /></PrivateRoute>} />
        <Route path="/list" element={<PrivateRoute><CustomerList /></PrivateRoute>} />
        <Route path="/view/:id" element={<PrivateRoute><ViewCustomer /></PrivateRoute>} />
        <Route path="/edit/:id" element={<PrivateRoute><EditCustomer /></PrivateRoute>} />

        {/* TICKETS */}
        <Route path="/tickets" element={<PrivateRoute><AllTickets /></PrivateRoute>} />
        <Route path="/tickets/create/:customerId" element={<PrivateRoute><CreateTicket /></PrivateRoute>} />

        {/* FEEDBACK */}
        <Route path="/feedback" element={<PrivateRoute><AllFeedback /></PrivateRoute>} />
        <Route path="/feedback/create/:customerId" element={<PrivateRoute><CreateFeedback /></PrivateRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
