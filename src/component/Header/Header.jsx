
import React from "react";
import "../../css/Style.css";
import "../../css/Header.css";
import HeaderLogo from "../../assets/r_logo.png";

const Header = () => {
  return (
    <header className="dce-header">

      {/* Top Information Bar */}
      <div className="dce-top-bar">
        <div className="dce-top-content">
          <span className="dce-portal-label">
            DCE Digital Learning Portal
          </span>

          <div className="dce-secure-label">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11" />
              <path d="m9 12 2 2 4-4" />
            </svg>

            <span>Secure Examination</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="dce-main-header">
        <div className="dce-header-content">

          <div className="dce-brand">

            <div className="dce-logo-container">
              <img
                src={HeaderLogo}
                alt="Dynamic Computer Education Logo"
                className="dce-logo"
              />
            </div>

            <div className="dce-brand-text">
              <span className="dce-brand-tagline">
                Learn · Practice · Achieve
              </span>

              <h1 className="dce-brand-title">
                Dynamic Computer Education
              </h1>

              <p className="dce-brand-subtitle">
                Online Examination System
              </p>
            </div>

          </div>

          {/* Portal Badge */}
          <div className="dce-portal-badge">
            <span className="dce-status-dot"></span>
            <span>Exam Portal</span>
          </div>

        </div>
      </div>

      <div className="dce-header-accent"></div>

    </header>
  );
};

export default Header;
