import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import Layout from "../components/Layout";

function CreateFeedback() {
  const { customerId } = useParams();
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState({
    rating: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (feedback.rating < 1 || feedback.rating > 5) {
      setError("Rating must be between 1 and 5");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        rating: Number(feedback.rating),
        message: feedback.message
      };

      await API.post(`/api/feedback/${customerId}`, payload);
      alert("✅ Feedback submitted successfully");
      navigate(-1);

    } catch (err) {
      console.error(err);
      setError("Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="page-container">
        <h2 className="mb-3 fw-bold">✍ Submit Feedback</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
          <label className="mb-1 fw-semibold">Rating (1–5)</label>
          <input
            type="number"
            name="rating"
            className="form-control mb-3"
            min="1"
            max="5"
            value={feedback.rating}
            onChange={handleChange}
            required
          />

          <label className="mb-1 fw-semibold">Message</label>
          <textarea
            name="message"
            className="form-control mb-3"
            rows="4"
            value={feedback.message}
            onChange={handleChange}
            required
          />

          <button
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default CreateFeedback;
