
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";
import "react-toastify/dist/ReactToastify.css";
import "../../css/Dashboard.css";
import NavBar from "../Header/Navbar";
import Loader from "../Header/Loader";

const DashboardIcon = ({ name, size = 22 }) => {
  const icons = {
    book: (
      <>
        <path d="M12 7v14" />
        <path d="M3 4h4a5 5 0 0 1 5 5 5 5 0 0 1 5-5h4v15h-4a5 5 0 0 0-5 2 5 5 0 0 0-5-2H3z" />
      </>
    ),
    building: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M9 21v-4h6v4M8 7h2M14 7h2M8 12h2M14 12h2" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    timer: (
      <>
        <circle cx="12" cy="14" r="8" />
        <path d="M10 2h4M12 6V2M12 10v4l3 2M18 6l2-2" />
      </>
    ),
    graduation: (
      <>
        <path d="m22 10-10-5-10 5 10 5 10-5Z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
      </>
    ),
    clipboard: (
      <>
        <rect x="5" y="4" width="14" height="18" rx="2" />
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="M9 11h6M9 15h6M9 19h4" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    play: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8 6 4-6 4z" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M12 5l7 7-7 7" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();

  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Existing student examination details API.
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);

      try {
        const response = await api.get("/getUserExamDetail");

        setApiData(response.data.data);
      } catch (error) {
        console.error("Error fetching examination details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Existing date functionality.
  const getCurrentDate = () => {
    const today = new Date();

    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();

    return `${dd}/${mm}/${yyyy}`;
  };

  const currentDate = getCurrentDate();

  // Existing start examination functionality.
  const startExam = (e, type_id) => {
    e.preventDefault();

    localStorage.setItem("type_id", type_id);

    navigate("/exam");
  };

  // Examination information cards.
  const examDetails = [
    {
      icon: "book",
      label: "Course Name",
      value: apiData?.activity?.name || "Not available",
    },
    {
      icon: "building",
      label: "Institute Name",
      value: "Dynamic Computer Education",
    },
    {
      icon: "location",
      label: "Exam Center",
      value: "Gozaria",
    },
    {
      icon: "clock",
      label: "Batch Time",
      value: apiData?.banch_time || "Not available",
    },
    {
      icon: "calendar",
      label: "Exam Date",
      value: currentDate,
    },
    {
      icon: "timer",
      label: "Exam Duration",
      value: "60 Minutes",
    },
  ];

  const instructions = [
    "Read each question carefully before answering.",
    "Ensure you have a stable internet connection.",
    "Review your answers before final submission.",
    "Avoid refreshing or closing the examination page.",
  ];

  return (
    <div className="dce-dashboard-page">

      <NavBar />

      <Loader visible={loading} />

      <main className="dce-dashboard-main">

        {/* Welcome Banner */}
        <section className="dce-dashboard-hero">

          <div className="dce-dashboard-hero-decoration" />

          <div className="dce-dashboard-hero-content">

            <span className="dce-dashboard-eyebrow">
              Student Dashboard
            </span>

            <h1>
              Ready for your examination?
            </h1>

            <p>
              Review your examination details before getting
              started. Take your next step towards success.
            </p>

            <div className="dce-dashboard-hero-brand">
              <DashboardIcon name="graduation" size={22} />
              <span>Dynamic Computer Education</span>
            </div>

          </div>

          <div className="dce-dashboard-hero-icon">
            <DashboardIcon name="graduation" size={100} />
          </div>

        </section>

        {/* Examination Details Card */}
        <section className="dce-dashboard-card">

          <div className="dce-dashboard-card-header">

            <div className="dce-dashboard-section-icon">
              <DashboardIcon name="clipboard" size={25} />
            </div>

            <div>
              <h2>Examination Details</h2>

              <p>
                Your assigned examination information
              </p>
            </div>

          </div>

          {/* Examination Details Grid */}
          <div className="dce-dashboard-details-grid">

            {examDetails.map((detail) => (
              <div
                className="dce-dashboard-detail-card"
                key={detail.label}
              >

                <div className="dce-dashboard-detail-icon">
                  <DashboardIcon name={detail.icon} />
                </div>

                <div className="dce-dashboard-detail-content">

                  <span className="dce-dashboard-detail-label">
                    {detail.label}
                  </span>

                  <h3 className="dce-dashboard-detail-value">
                    {detail.value}
                  </h3>

                </div>

              </div>
            ))}

          </div>

          {/* Examination Instructions */}
          <div className="dce-dashboard-instructions">

            <div className="dce-dashboard-instructions-heading">

              <DashboardIcon name="info" size={23} />

              <h3>Before you begin</h3>

            </div>

            <div className="dce-dashboard-instructions-list">

              {instructions.map((instruction) => (
                <div
                  className="dce-dashboard-instruction"
                  key={instruction}
                >
                  <DashboardIcon name="check" size={17} />
                  <span>{instruction}</span>
                </div>
              ))}

            </div>

          </div>

          {/* Start Examination */}
          <div className="dce-dashboard-actions">

            <button
              type="button"
              className="dce-dashboard-start"
              disabled={loading || !apiData?.exam_type}
              onClick={(e) =>
                startExam(e, apiData?.exam_type)
              }
            >
              <DashboardIcon name="play" size={23} />

              <span>Start Examination</span>

              <DashboardIcon name="arrow" size={21} />
            </button>

            {!loading && !apiData?.exam_type && (
              <p
                className="dce-dashboard-unavailable"
                role="status"
              >
                Examination details are unavailable.
                Please contact your institute.
              </p>
            )}

            <p className="dce-dashboard-action-note">
              Best of luck with your examination!
            </p>

          </div>

        </section>

        <div className="dce-dashboard-footer-note">
          Dynamic Computer Education
          &middot; Online Examination System
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
