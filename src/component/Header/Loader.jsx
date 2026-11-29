
import React from "react";
import "../../css/Loader.css";

const Loader = ({ visible }) => {
  if (!visible) {
    return null;
  }

  return (
    <div
      className="dce-loader-overlay"
      role="status"
      aria-live="polite"
      aria-label="Processing your request"
    >
      <div className="dce-loader-card">

        {/* Animated Spinner */}
        <div className="dce-loader-spinner-container">
          <div className="dce-loader-spinner"></div>
          <span className="dce-loader-brand">DCE</span>
        </div>

        {/* Loading Message */}
        <h3 className="dce-loader-title">
          Please wait
        </h3>

        <p className="dce-loader-description">
          Processing your request...
        </p>

        {/* Animated Loading Dots */}
        <div className="dce-loader-dots" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </div>
  );
};

export default Loader;
