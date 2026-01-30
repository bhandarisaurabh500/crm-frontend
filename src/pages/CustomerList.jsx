import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import Layout from "../components/Layout";
import DeleteModal from "../components/DeleteModal";

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [deleteState, setDeleteState] = useState({
    show: false,
    customer: null,
    loading: false
  });

  // ================= FETCH CUSTOMERS =================
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await API.get("/api/customers");
        setCustomers(res.data ?? []);
      } catch (err) {
        console.error(err);
        setError("Failed to load customers. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  // ================= SEARCH FILTER =================
  const filteredCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return customers;

    return customers.filter((c) => {
      const haystack = `
        ${c?.name || ""}
        ${c?.email || ""}
        ${c?.phone || ""}
        ${c?.company || ""}
      `.toLowerCase();

      return haystack.includes(q);
    });
  }, [customers, query]);

  // ================= DELETE =================
  const openDelete = (customer) => {
    setDeleteState({ show: true, customer, loading: false });
  };

  const closeDelete = () => {
    setDeleteState({ show: false, customer: null, loading: false });
  };

  const confirmDelete = async () => {
    if (!deleteState.customer?.id) return;

    try {
      setDeleteState((s) => ({ ...s, loading: true }));
      await API.delete(`/api/customers/${deleteState.customer.id}`);

      setCustomers((prev) =>
        prev.filter((c) => c.id !== deleteState.customer.id)
      );

      closeDelete();
    } catch (err) {
      console.error(err);
      setDeleteState((s) => ({ ...s, loading: false }));
      setError("Failed to delete customer. Please try again.");
    }
  };

  // ================= UTILS =================
  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    return (
      parts[0]?.charAt(0).toUpperCase() +
      (parts[1]?.charAt(0).toUpperCase() || "")
    );
  };

  // ================= UI =================
  return (
    <Layout>
      <div className="page-container">

        {/* HEADER */}
        <div className="page-header d-flex justify-content-between align-items-center">
          <div>
            <h1 className="page-title">
              <i className="bi bi-people me-2"></i>
              Customers
            </h1>
            <p className="page-subtitle">
              Manage customers and appointment history
            </p>
          </div>

          <Link to="/add" className="btn btn-primary">
            <i className="bi bi-person-plus me-2"></i>
            Add Customer
          </Link>
        </div>

        {/* ERROR */}
        {error && (
          <div className="alert alert-danger">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {/* CARD */}
        <div className="card shadow-sm">
          <div className="card-body">

            {/* SEARCH */}
            <div className="row mb-3 align-items-center">
              <div className="col-md-6">
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    className="form-control form-control-lg"
                    placeholder="Search by name, email, phone, company..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="col-md-6 text-end">
                <span className="text-muted">
                  {loading
                    ? "Loading..."
                    : `${filteredCustomers.length} customer(s)`}
                </span>
              </div>
            </div>

            {/* TABLE */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3 text-muted">Loading customers...</p>
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-people fs-1 text-muted"></i>
                <h5 className="mt-3">No customers found</h5>
                <p className="text-muted">Add your first customer</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Company</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCustomers.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div className="customer-avatar">
                              {getInitials(c.name)}
                            </div>
                            <div>
                              <div className="fw-semibold">{c.name}</div>
                              <small className="text-muted">
                                ID: {c.id}
                              </small>
                            </div>
                          </div>
                        </td>

                        <td>{c.email}</td>
                        <td>{c.phone}</td>
                        <td>
                          {c.company ? (
                            <span className="badge bg-primary">
                              {c.company}
                            </span>
                          ) : (
                            "—"
                          )}
                        </td>

                        <td className="text-end">
                          <div className="d-flex justify-content-end gap-2">
                            <Link
                              to={`/view/${c.id}`}
                              className="btn btn-outline-info btn-sm"
                            >
                              <i className="bi bi-eye me-1"></i> View
                            </Link>

                            <Link
                              to={`/edit/${c.id}`}
                              className="btn btn-outline-primary btn-sm"
                            >
                              <i className="bi bi-pencil me-1"></i> Edit
                            </Link>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => openDelete(c)}
                            >
                              <i className="bi bi-trash me-1"></i> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* DELETE MODAL */}
        <DeleteModal
          show={deleteState.show}
          onClose={closeDelete}
          onConfirm={confirmDelete}
          customerName={deleteState.customer?.name}
          loading={deleteState.loading}
        />
      </div>
    </Layout>
  );
}
