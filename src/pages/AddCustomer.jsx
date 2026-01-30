import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Layout from "../components/Layout";

export default function AddCustomer() {
  const navigate = useNavigate();

  /* ================= STATE ================= */

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  const [appointment, setAppointment] = useState({
    status: "NEW",
    appointmentDate: "",
    appointmentTime: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  /* ================= SUBMIT ================= */

  const submit = async (e) => {
    e.preventDefault();
    console.log("SUBMIT CLICKED");

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      /* 1️⃣ SAVE CUSTOMER */
      const customerRes = await API.post("/api/customers", {
        ...customer
      });

      console.log("CUSTOMER SAVED:", customerRes.data);

      const customerId = customerRes.data?.id;
      if (!customerId) {
        throw new Error("Customer ID not returned from server");
      }

      /* 2️⃣ SAVE APPOINTMENT (OPTIONAL) */
      if (appointment.appointmentDate) {
        const appointmentPayload = {
          status: appointment.status,
          appointmentDate: appointment.appointmentDate,
          appointmentTime: appointment.appointmentTime || null,
          description: appointment.description || ""
        };

        console.log("APPOINTMENT SENT:", appointmentPayload);

        await API.post(`/api/leads/${customerId}`, appointmentPayload);
      }

      setSuccess(true);

      setTimeout(() => {
        navigate("/list");
      }, 800);

    } catch (err) {
      console.error("FULL ERROR:", err);

      // ✅ NETWORK ERROR (server down / CORS / no internet)
      if (!err.response) {
        setError("Network error: Unable to connect to server. Please try again.");
      }
      // ✅ BACKEND ERROR (4xx / 5xx)
      else {
        setError(
          err.response?.data?.message ||
          "Server error. Please check inputs."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <Layout>
      <div className="page-container">

        {/* HEADER */}
        <div className="page-header">
          <h1 className="page-title">
            <i className="bi bi-person-plus me-2"></i>
            Add Customer & Appointment
          </h1>
          <p className="page-subtitle">
            Register customer and schedule appointment
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="alert alert-danger">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="alert alert-success">
            <i className="bi bi-check-circle me-2"></i>
            Saved successfully!
          </div>
        )}

        {/* FORM */}
        <div className="card">
          <div className="card-body">
            <form onSubmit={submit} noValidate>

              {/* CUSTOMER */}
              <h5 className="fw-bold mb-3">Customer Details</h5>
              <div className="row g-3">

                <div className="col-md-6">
                  <input
                    className="form-control"
                    placeholder="Full Name"
                    value={customer.name}
                    onChange={e =>
                      setCustomer({ ...customer, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={customer.email}
                    onChange={e =>
                      setCustomer({ ...customer, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control"
                    placeholder="Phone"
                    value={customer.phone}
                    onChange={e =>
                      setCustomer({ ...customer, phone: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="col-md-6">
                  <input
                    className="form-control"
                    placeholder="Company"
                    value={customer.company}
                    onChange={e =>
                      setCustomer({ ...customer, company: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <hr className="my-4" />

              {/* APPOINTMENT */}
              <h5 className="fw-bold mb-3">Appointment (Optional)</h5>
              <div className="row g-3">

                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={appointment.status}
                    onChange={e =>
                      setAppointment({ ...appointment, status: e.target.value })
                    }
                  >
                    <option value="NEW">NEW</option>
                    <option value="FOLLOW_UP">FOLLOW UP</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <input
                    type="date"
                    className="form-control"
                    value={appointment.appointmentDate}
                    onChange={e =>
                      setAppointment({
                        ...appointment,
                        appointmentDate: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-md-4">
                  <input
                    type="time"
                    className="form-control"
                    value={appointment.appointmentTime}
                    onChange={e =>
                      setAppointment({
                        ...appointment,
                        appointmentTime: e.target.value
                      })
                    }
                  />
                </div>

                <div className="col-12">
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Notes"
                    value={appointment.description}
                    onChange={e =>
                      setAppointment({
                        ...appointment,
                        description: e.target.value
                      })
                    }
                  />
                </div>
              </div>

              {/* ACTIONS */}
              <div className="mt-4 d-flex gap-2">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg flex-fill"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Customer"}
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg"
                  onClick={() => navigate("/list")}
                >
                  Back
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </Layout>
  );
}
 