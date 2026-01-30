import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // ✅ Better active check (works for sub routes also)
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="app-layout">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/dashboard">
            <i className="bi bi-briefcase me-2"></i>
            CRM System
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">

              {/* Dashboard */}
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/dashboard") ? "active" : ""}`}
                  to="/dashboard"
                >
                  <i className="bi bi-speedometer2 me-1"></i>
                  Dashboard
                </Link>
              </li>

              {/* Customers */}
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/list") ? "active" : ""}`}
                  to="/list"
                >
                  <i className="bi bi-people me-1"></i>
                  Customers
                </Link>
              </li>

              {/* Add Customer */}
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/add") ? "active" : ""}`}
                  to="/add"
                >
                  <i className="bi bi-person-plus me-1"></i>
                  Add Customer
                </Link>
              </li>

              {/* Tickets */}
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/tickets") ? "active" : ""}`}
                  to="/tickets"
                >
                  <i className="bi bi-ticket-perforated me-1"></i>
                  Tickets
                </Link>
              </li>

              {/* Feedback */}
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/feedback") ? "active" : ""}`}
                  to="/feedback"
                >
                  <i className="bi bi-chat-dots me-1"></i>
                  Feedback
                </Link>
              </li>

              {/* Logout */}
              <li className="nav-item ms-2">
                <button
                  className="btn btn-outline-light btn-sm"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </li>

            </ul>
          </div>
        </div>
      </nav>

      <main className="main-content container mt-4">
        {children}
      </main>
    </div>
  );
}
