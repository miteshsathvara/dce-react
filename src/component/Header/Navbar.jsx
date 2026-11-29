
import React, { useEffect, useState } from "react";
import "../../css/Navbar.css";
import HumanStart from "../../assets/human-start.png";
import { useNavigate } from "react-router-dom";
import api from "../Dashboard/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const [apiData, setApiData] = useState([]);
  const navigate = useNavigate();

  // Existing profile API.
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/getUserExamDetail");

        setApiData(response.data.data);
      } catch (error) {
        // Handle error or redirect to login.
      }
    };

    fetchProfile();
  }, []);

  // Existing logout functionality.
  const logout = (e) => {
    e.preventDefault();

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("selectedAnswer-")) {
        localStorage.removeItem(key);
      }
    });

    localStorage.removeItem("token");
    localStorage.removeItem("type_id");

    toast.success("Logout Successfully.", {
      autoClose: 1500,
    });

    navigate("/");
  };

  // Existing date functionality.
  const getCurrentDate = () => {
    const today = new Date();

    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();

    return `${dd}/${mm}/${yyyy}`;
  };

  const currentDate = getCurrentDate();

  return (
    <nav className="dce-navbar" aria-label="Student navigation">

      {/* Top Navigation Bar */}
      <div className="dce-navbar-top">
        <div className="dce-navbar-top-content">
          <span>Student Examination Portal</span>

          <span className="dce-navbar-top-brand">
            Dynamic Computer Education
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="dce-navbar-content">

        {/* Student Profile */}
        <div className="dce-navbar-profile">

          <div className="dce-navbar-avatar">
            <img
              src={HumanStart}
              alt="Student profile"
            />
          </div>

          <div className="dce-navbar-profile-info">
            <span className="dce-navbar-welcome">
              Welcome, Student
            </span>

            <h2 className="dce-navbar-name">
              {apiData?.first_name} {apiData?.last_name}
            </h2>

            <div className="dce-navbar-session">
              <span className="dce-navbar-status-dot"></span>
              <span>Exam session</span>
            </div>
          </div>

        </div>

        {/* Navigation Actions */}
        <div className="dce-navbar-actions">

          {/* Current Date */}
          <div className="dce-navbar-date">

            <div className="dce-navbar-date-icon">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="16"
                  rx="2"
                />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
            </div>

            <div className="dce-navbar-date-info">
              <span className="dce-navbar-date-label">
                Today's Date
              </span>

              <span className="dce-navbar-date-value">
                {currentDate}
              </span>
            </div>

          </div>

          <div className="dce-navbar-divider"></div>

          {/* Logout Button */}
          <button
            type="button"
            className="dce-navbar-logout"
            onClick={logout}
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
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
            </svg>

            <span>Logout</span>
          </button>

        </div>

      </div>

      <div className="dce-navbar-accent"></div>

    </nav>
  );
};

export default Navbar;
