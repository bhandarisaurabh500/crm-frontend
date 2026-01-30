import React, { useState } from "react";
import API from "../api/api";

export default function VerifyOtp() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const verify = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post(
        `/api/auth/verify-otp?email=${email}&otp=${otp}`
      );

      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <i className="bi bi-shield-check"></i>
          </div>
          <h2 className="login-title">Verify OTP</h2>
          <p className="login-subtitle">Enter the OTP sent to your email</p>
        </div>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError("")}
            ></button>
          </div>
        )}

        <form onSubmit={verify} className="login-form">
          <div className="form-group">
            <label className="form-label">
              <i className="bi bi-envelope me-2"></i>Email Address
            </label>
            <input
              className="form-control form-control-lg"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <i className="bi bi-key me-2"></i>OTP Code
            </label>
            <input
              className="form-control form-control-lg text-center"
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength="6"
              required
              disabled={loading}
              style={{ letterSpacing: "0.5rem", fontSize: "1.5rem", fontWeight: "bold" }}
            />
          </div>

          <button
            className="btn btn-primary btn-lg w-100 login-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Verifying...
              </>
            ) : (
              <>
                <i className="bi bi-shield-check me-2"></i>
                Verify OTP
              </>
            )}
          </button>
        </form>

        <div className="login-footer">
          <p className="text-muted mb-0">
            <i className="bi bi-info-circle me-1"></i>
            Check your email for the verification code
          </p>
        </div>
      </div>
    </div>
  );
}
