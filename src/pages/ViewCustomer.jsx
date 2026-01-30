import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";
import Layout from "../components/Layout";

export default function ViewCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ================= FETCH CUSTOMER =================
        const customerRes = await API.get(`/api/customers/${id}`);
        setCustomer(customerRes.data);

        // ================= FETCH APPOINTMENT =================
        try {
          const leadRes = await API.get(`/api/leads/customer/${id}`);
          console.log("Lead API response:", leadRes.data);

          // ✅ STRICT CHECK (IMPORTANT)
          if (leadRes.data && leadRes.data.id) {
            setLead(leadRes.data);
          } else {
            setLead(null);
          }
        } catch (err) {
          console.warn("No appointment found");
          setLead(null);
        }

      } catch (err) {
        console.error(err);
        setError("Failed to load customer");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // ================= LOADING =================
  if (loading) {
    return (
      <Layout>
        <div className="page-container text-center py-5">
          <div className="spinner-border text-primary"></div>
          <p className="mt-3">Loading customer...</p>
        </div>
      </Layout>
    );
  }

  // ================= ERROR =================
  if (error || !customer) {
    return (
      <Layout>
        <div className="page-container text-center py-5">
          <h4 className="text-danger">Customer not found</h4>
          <button className="btn btn-primary" onClick={() => navigate("/list")}>
            Back
          </button>
        </div>
      </Layout>
    );
  }

  // ================= UI =================
  return (
    <Layout>
      <div className="page-container">

        <div className="page-header d-flex justify-content-between align-items-center">
          <h1 className="page-title">Customer Details</h1>
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/list")}
          >
            Back
          </button>
        </div>

        <div className="row g-4">

          {/* LEFT CARD */}
          <div className="col-lg-4">
            <div className="card text-center">
              <div className="card-body">
                <div className="customer-avatar mx-auto mb-3">
                  {customer.name?.charAt(0)}
                </div>
                <h4>{customer.name}</h4>
                <p className="text-muted">{customer.company}</p>
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="col-lg-8">

            {/* PERSONAL INFO */}
            <div className="card mb-4">
              <div className="card-header bg-primary text-white">
                Personal Information
              </div>
              <div className="card-body">
                <p><strong>Email:</strong> {customer.email}</p>
                <p><strong>Phone:</strong> {customer.phone}</p>
                <p><strong>Company:</strong> {customer.company}</p>
              </div>
            </div>

            {/* APPOINTMENT INFO */}
            <div className="card">
              <div className="card-header bg-success text-white">
                Appointment Details
              </div>
              <div className="card-body">
                {lead && lead.id ? (
                  <>
                    <p><strong>Status:</strong> {lead.status}</p>
                    <p><strong>Date:</strong> {lead.appointmentDate}</p>
                    <p>
                      <strong>Time:</strong>{" "}
                      {lead.appointmentTime
                        ? lead.appointmentTime.substring(0, 5)
                        : "N/A"}
                    </p>
                    <p>{lead.description}</p>
                  </>
                ) : (
                  <p className="text-muted">No appointment scheduled</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}
