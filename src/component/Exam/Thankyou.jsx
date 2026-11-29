
import React from "react";
import "../../css/Style.css";
import "../../css/Thankyou.css";
import NavBar from "../Header/Navbar";

const Thankyou = () => {
  return (
    <div className="dce-thankyou-page">

      <NavBar />

      <main className="dce-thankyou-main">

        <section className="dce-thankyou-card">

          {/* Top Accent */}
          <div className="dce-thankyou-accent" />

          <div className="dce-thankyou-content">

            {/* Decorative Elements */}
            <div
              className="dce-thankyou-decoration"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
            </div>

            {/* Completion Icon */}
            <div className="dce-thankyou-icon-wrapper">

              <div className="dce-thankyou-icon">

                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />

                  <path
                    className="dce-thankyou-check"
                    d="m8 12 3 3 5-6"
                  />
                </svg>

              </div>

            </div>

            {/* Main Heading */}
            <span className="dce-thankyou-eyebrow">
              DCE Online Examination
            </span>

            <h1 className="dce-thankyou-title">
              Thank You!
            </h1>

            <h2 className="dce-thankyou-subtitle">
              You have reached the end of your examination.
            </h2>

            <p className="dce-thankyou-description">
              Thank you for participating in the online
              examination. We appreciate your effort
              and dedication.
            </p>

            <div className="dce-thankyou-divider" />

            {/* Institute Information */}
            <div className="dce-thankyou-institute">

              <div className="dce-thankyou-institute-icon">

                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m22 10-10-5-10 5 10 5 10-5Z" />

                  <path d="M6 12v5c3 3 9 3 12 0v-5" />

                  <path d="M22 10v6" />
                </svg>

              </div>

              <div className="dce-thankyou-institute-info">

                <h3>Dynamic Computer Education</h3>

                <p>Online Examination System</p>

                <span>Gozaria, Mehsana</span>

              </div>

            </div>

            {/* Appreciation Message */}
            <div className="dce-thankyou-message">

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
                <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
              </svg>

              <span>
                Wishing you great success ahead!
              </span>

            </div>

            <p className="dce-thankyou-tagline">
              Learn &middot; Practice &middot; Achieve
            </p>

          </div>

        </section>

      </main>

    </div>
  );
};

export default Thankyou;
