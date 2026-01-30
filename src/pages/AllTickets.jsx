import React, { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";

export default function AllTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/api/tickets")
      .then(res => setTickets(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const statusBadge = (status) => {
    if (status === "OPEN") return "badge bg-success";
    if (status === "CLOSED") return "badge bg-secondary";
    return "badge bg-warning text-dark";
  };

  return (
    <Layout>
      <div className="container mt-4">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold">
            🎫 All Tickets
          </h3>
          <span className="text-muted">
            Total: {tickets.length}
          </span>
        </div>

        {/* CARD */}
        <div className="card shadow-sm">
          <div className="card-body p-0">

            {loading ? (
              <div className="p-4 text-center">Loading...</div>
            ) : tickets.length === 0 ? (
              <div className="p-4 text-center text-muted">
                No tickets found
              </div>
            ) : (
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Subject</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Customer</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {tickets.map((t, i) => (
                    <tr key={t.id}>
                      <td>{i + 1}</td>
                      <td className="fw-semibold">{t.subject}</td>
                      <td>{t.description}</td>
                      <td>
                        <span className={statusBadge(t.status)}>
                          {t.status}
                        </span>
                      </td>
                      <td>{t.customerName}</td>
                      <td className="text-center">
                        {t.status === "OPEN" && (
                          <button className="btn btn-sm btn-danger">
                            Close
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

          </div>
        </div>

      </div>
    </Layout>
  );
}
