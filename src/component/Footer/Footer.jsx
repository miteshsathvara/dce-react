
import React from "react";
import "../../css/Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dce-footer">

      <div className="dce-footer-accent" />

      <div className="dce-footer-container">

        <div className="dce-footer-content">

          {/* Brand Information */}
          <div className="dce-footer-brand">

            <div className="dce-footer-brand-heading">

              <div className="dce-footer-logo">
                <svg
                  width="30"
                  height="30"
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

              <div>
                <h2>Dynamic Computer</h2>

                <span className="dce-footer-brand-label">
                  Education &amp; Examination
                </span>
              </div>

            </div>

            <p className="dce-footer-tagline">
              Learn. Practice. Achieve.
            </p>

            <p className="dce-footer-description">
              Online Examination System
            </p>

          </div>

          {/* Contact Information */}
          <div className="dce-footer-contact">

            <h3 className="dce-footer-heading">
              Contact Information
            </h3>

            {/* Address */}
            <div className="dce-footer-contact-item">

              <div className="dce-footer-contact-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>

              <address className="dce-footer-address">
                FF/9-13, Shivam Arcade, Samou Road,
                <br />
                Nr. Harikunj Plaza, Gozaria,
                <br />
                Ta &amp; Di-Mehsana - 382825.
              </address>

            </div>

            {/* Mobile Number */}
            <div className="dce-footer-contact-item">

              <div className="dce-footer-contact-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.26a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" />
                </svg>
              </div>

              <a
                href="tel:+919979451812"
                className="dce-footer-phone"
              >
                +91 99794 51812
              </a>

            </div>

          </div>

        </div>

        {/* Copyright Section */}
        <div className="dce-footer-bottom">

          <p className="dce-footer-copyright">
            &copy; {currentYear} Dynamic Computer Education.
            All rights reserved.
          </p>

          <p className="dce-footer-credit">
            Designed &amp; developed by{" "}
            <span>Dynamic Computer, Gozaria.</span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
