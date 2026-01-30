import React from "react";

export default function DeleteModal({ show, onClose, onConfirm, customerName, loading }) {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content delete-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header delete-modal-header">
          <div className="delete-icon-wrapper">
            <i className="bi bi-exclamation-triangle-fill"></i>
          </div>
          <h4 className="modal-title">Confirm Delete</h4>
        </div>
        
        <div className="modal-body">
          <p className="delete-message">
            Are you sure you want to delete <strong>{customerName}</strong>?
          </p>
          <p className="delete-warning text-muted">
            <i className="bi bi-info-circle me-2"></i>
            This action cannot be undone. All customer data and appointments will be permanently removed.
          </p>
        </div>
        
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onClose}
            disabled={loading}
          >
            <i className="bi bi-x-circle me-2"></i>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Deleting...
              </>
            ) : (
              <>
                <i className="bi bi-trash me-2"></i>
                Delete Customer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

