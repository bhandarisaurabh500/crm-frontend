import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";
import Layout from "../components/Layout";

export default function EditCustomer() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    appointmentDate: "",
    appointmentTime: "",
    appointmentNote: ""
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setFetching(true);
        const res = await API.get(`/api/customers/${id}`);
        const customer = res.data;
        
        setData({
          name: customer.name || "",
          email: customer.email || "",
          phone: customer.phone || "",
          company: customer.company || "",
          appointmentDate: customer.appointmentDate || "",
          appointmentTime: customer.appointmentTime || "",
          appointmentNote: customer.appointmentNote || ""
        });
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to load customer data. Please try again.");
      } finally {
        setFetching(false);
      }
    };

    if (id) {
      fetchCustomer();
    }
  }, [id]);

  const handleChange = (field, value) => {
    setData({ ...data, [field]: value });
    setError("");
    setSuccess(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await API.put(`/api/customers/${id}`, data);

      setSuccess(true);

      setTimeout(() => {
        navigate("/list");
      }, 2000);

    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to update customer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <Layout>
        <div className="page-container">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading customer data...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">
            <i className="bi bi-pencil-square me-2"></i>
            Edit Customer
          </h1>
          <p className="page-subtitle">
            Update customer information and appointment details
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                {success && (
                  <div className="alert alert-success">
                    <i className="bi bi-check-circle me-2"></i>
                    Customer updated successfully! Redirecting...
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={submit}>
                  {/* Customer Info */}
                  <h5 className="fw-semibold mb-3">
                    <i className="bi bi-person-lines-fill me-2 text-primary"></i>
                    Customer Information
                  </h5>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Full Name</label>
                      <input
                        className="form-control form-control-lg"
                        value={data.name}
                        onChange={e => handleChange("name", e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email</label>
                      <input
                        type="email"
                        className="form-control form-control-lg"
                        value={data.email}
                        onChange={e => handleChange("email", e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone</label>
                      <input
                        className="form-control form-control-lg"
                        value={data.phone}
                        onChange={e => handleChange("phone", e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Company</label>
                      <input
                        className="form-control form-control-lg"
                        value={data.company}
                        onChange={e => handleChange("company", e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Appointment Section */}
                  <hr className="my-4" />

                  <h5 className="fw-semibold mb-3">
                    <i className="bi bi-calendar-event me-2 text-success"></i>
                    Appointment Details
                  </h5>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Appointment Date
                      </label>
                      <input
                        type="date"
                        className="form-control form-control-lg"
                        value={data.appointmentDate}
                        onChange={e => handleChange("appointmentDate", e.target.value)}
                        disabled={loading}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Appointment Time
                      </label>
                      <input
                        type="time"
                        className="form-control form-control-lg"
                        value={data.appointmentTime}
                        onChange={e => handleChange("appointmentTime", e.target.value)}
                        disabled={loading}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">
                        Appointment Notes
                      </label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={data.appointmentNote}
                        onChange={e => handleChange("appointmentNote", e.target.value)}
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="mt-4 d-flex gap-2">
                    <button
                      className="btn btn-primary btn-lg flex-fill"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle me-2"></i>
                          Update Customer
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg"
                      onClick={() => navigate("/list")}
                      disabled={loading}
                    >
                      <i className="bi bi-x-circle me-2"></i>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

