import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import Layout from "../components/Layout";

export default function CreateTicket() {
  const { customerId } = useParams();   // ✅ FIX
  const navigate = useNavigate();

  const [form, setForm] = useState({
    subject: "",
    description: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    await API.post(`/api/tickets/${customerId}`, form);
    alert("Ticket created");
    navigate(-1);
  };

  return (
    <Layout>
      <div className="page-container">
        <h2 className="mb-3">Create Ticket</h2>

        <form onSubmit={submit} className="card p-4">
          <input
            className="form-control mb-3"
            placeholder="Subject"
            onChange={e => setForm({ ...form, subject: e.target.value })}
            required
          />

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            onChange={e => setForm({ ...form, description: e.target.value })}
            required
          />

          <button className="btn btn-primary">Create Ticket</button>
        </form>
      </div>
    </Layout>
  );
}
