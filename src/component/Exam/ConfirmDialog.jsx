
import React from "react";
import "../../css/ConfirmDialog.css";

const ConfirmDialog = ({
  onConfirm,
  onCancel,
  isVisible,
}) => {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="dce-confirm-overlay">

      <div
        className="dce-confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dce-confirm-title"
        aria-describedby="dce-confirm-description"
      >

        {/* Confirmation Icon */}
        <div className="dce-confirm-icon">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect
              x="5"
              y="4"
              width="14"
              height="18"
              rx="2"
            />
            <rect
              x="9"
              y="2"
              width="6"
              height="4"
              rx="1"
            />
            <path d="m9 14 2 2 4-4" />
          </svg>
        </div>

        {/* Confirmation Heading */}
        <h2
          id="dce-confirm-title"
          className="dce-confirm-title"
        >
          Submit Examination?
        </h2>

        <p
          id="dce-confirm-description"
          className="dce-confirm-description"
        >
          Are you sure you want to submit your examination?
        </p>

        {/* Information Message */}
        <div className="dce-confirm-notice">

          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
          </svg>

          <p>
            Please review your answers before submitting
            your examination.
          </p>

        </div>

        {/* Confirmation Actions */}
        <div className="dce-confirm-actions">

          <button
            type="button"
            className="dce-confirm-cancel"
            onClick={onCancel}
          >
            Continue Exam
          </button>

          <button
            type="button"
            className="dce-confirm-submit"
            onClick={onConfirm}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="m8 12 3 3 5-6" />
            </svg>

            Submit Exam
          </button>

        </div>

      </div>

    </div>
  );
};

export default ConfirmDialog;
