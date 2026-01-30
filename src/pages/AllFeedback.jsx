import React, { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";

function AllFeedback() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const res = await API.get("/api/feedback");
      setFeedbackList(res.data || []);
    } catch (err) {
      setError("Failed to load feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">📢 Customer Feedback</h2>
          <p className="page-subtitle">
            Total Feedback: {feedbackList.length}
          </p>
        </div>

        {loading && <p>Loading feedback...</p>}

        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && feedbackList.length === 0 && (
          <p className="text-muted">No feedback available</p>
        )}

        {!loading && feedbackList.length > 0 && (
          <div className="card">
            <div className="card-body p-0">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Rating</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {feedbackList.map((fb, index) => (
                    <tr key={fb.id}>
                      <td>{index + 1}</td>
                      <td className="feedback-customer">
                        {fb.customer?.name || "N/A"}
                      </td>
                      <td className="feedback-rating">
                        {"★".repeat(fb.rating)}
                        {"☆".repeat(5 - fb.rating)}
                      </td>
                      <td className="feedback-message">
                        {fb.message}
                      </td>
                      <td className="feedback-date">
                        {fb.createdDate
                          ? new Date(fb.createdDate).toLocaleDateString()
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default AllFeedback;
