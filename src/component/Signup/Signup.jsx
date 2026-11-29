
import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.png";
import eye from "../../assets/eye.png";
import eye_c from "../../assets/eye_c.png";
import "../../css/Signup.css";
import { useNavigate } from "react-router-dom";
import api from "../Dashboard/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loader from "../Header/Loader";

const initialFormState = {
  first_name: "",
  last_name: "",
  middle_name: "",
  mobile_number: "",
  banch_time: "",
  exam_type: "",
};

const batchTimes = [
  "7 AM - 8 AM",
  "8 AM - 9 AM",
  "9 AM - 10 AM",
  "10 AM - 11 AM",
  "11 AM - 12 PM",
  "12 PM - 1 PM",
  "1 PM - 2 PM",
  "2 PM - 3 PM",
  "3 PM - 4 PM",
  "4 PM - 5 PM",
  "5 PM - 6 PM",
  "6 PM - 7 PM",
  "7 PM - 8 PM",
];

const Signup = () => {
  const navigate = useNavigate();

  const [examTypes, setExamTypes] = useState([]);
  const [password, setPassword] = useState("");
  const [cpassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] = useState(initialFormState);

  // Fetch existing examination types.
  useEffect(() => {
    const fetchExamType = async () => {
      setLoading(true);

      try {
        const response = await api.get("/activityType");

        setExamTypes(response.data.data);
      } catch (error) {
        console.error("Error fetching exam types:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExamType();
  }, []);

  // Handle registration form fields.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Registration API.
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== cpassword) {
      toast.error("Passwords do not match!", {
        autoClose: 2000,
      });

      return;
    }

    setLoading(true);

    try {
      const result = await api.post("/register", {
        formData: {
          ...formData,
          password,
        },
      });

      console.log(result.data.status);

      if (result.data.status === "Success") {
        toast.success(result.data.message, {
          autoClose: 2000,
        });

        navigate("/");
      }
    } catch (error) {
      if (error.response?.data?.status === "Failed") {
        toast.error(error.response.data.message, {
          autoClose: 2000,
        });
      }

      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Navigate back to login.
  const registration = () => {
    navigate("/");
  };

  // Reset registration form.
  const handleReset = () => {
    setFormData(initialFormState);
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <div className="dce-signup-page">

      <Loader visible={loading} />

      <main className="dce-signup-main">

        <div className="dce-signup-card">

          {/* Registration Header */}
          <div className="dce-signup-header">

            <div className="dce-signup-decoration" />

            <div className="dce-signup-header-content">

              <div className="dce-signup-brand">

                <div className="dce-signup-logo">
                  <img
                    src={logo}
                    alt="Dynamic Computer Education"
                  />
                </div>

                <div className="dce-signup-heading">

                  <span className="dce-signup-eyebrow">
                    Dynamic Computer Education
                  </span>

                  <h1>Student Registration</h1>

                  <p>
                    Create your account to start your
                    examination journey.
                  </p>

                </div>

              </div>

              <button
                type="button"
                className="dce-signup-header-login"
                onClick={registration}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m12 19-7-7 7-7" />
                  <path d="M5 12h14" />
                </svg>

                Back to Login
              </button>

            </div>
          </div>

          {/* Registration Form */}
          <form
            className="dce-signup-form"
            onSubmit={handleSubmit}
          >

            <div className="dce-signup-intro">

              <h2>Create your account</h2>

              <p>
                Please enter your details below.
                Fields marked with an asterisk are required.
              </p>

            </div>

            {/* Personal Information */}
            <section className="dce-signup-section">

              <div className="dce-signup-section-heading">

                <div className="dce-signup-section-icon">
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
                    <circle cx="12" cy="7" r="4" />
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  </svg>
                </div>

                <div>
                  <h3>Personal information</h3>
                  <p>Enter your basic student details.</p>
                </div>

              </div>

              <div className="dce-signup-grid">

                {/* First Name */}
                <div className="dce-signup-field">

                  <label htmlFor="first_name">
                    First Name <span>*</span>
                  </label>

                  <input
                    id="first_name"
                    className="dce-signup-input"
                    name="first_name"
                    type="text"
                    placeholder="Enter first name"
                    value={formData.first_name}
                    onChange={handleChange}
                    autoComplete="given-name"
                    required
                  />

                </div>

                {/* Father Name */}
                <div className="dce-signup-field">

                  <label htmlFor="middle_name">
                    Father Name <span>*</span>
                  </label>

                  <input
                    id="middle_name"
                    className="dce-signup-input"
                    name="middle_name"
                    type="text"
                    placeholder="Enter father name"
                    value={formData.middle_name}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* Surname */}
                <div className="dce-signup-field">

                  <label htmlFor="last_name">
                    Surname <span>*</span>
                  </label>

                  <input
                    id="last_name"
                    className="dce-signup-input"
                    name="last_name"
                    type="text"
                    placeholder="Enter surname"
                    value={formData.last_name}
                    onChange={handleChange}
                    autoComplete="family-name"
                    required
                  />

                </div>

                {/* Mobile Number */}
                <div className="dce-signup-field">

                  <label htmlFor="mobile_number">
                    Mobile Number <span>*</span>
                  </label>

                  <input
                    id="mobile_number"
                    className="dce-signup-input"
                    name="mobile_number"
                    type="tel"
                    inputMode="numeric"
                    placeholder="Enter mobile number"
                    value={formData.mobile_number}
                    onChange={handleChange}
                    autoComplete="tel"
                    required
                  />

                </div>

              </div>
            </section>

            {/* Account Security */}
            <section className="dce-signup-section">

              <div className="dce-signup-section-heading">

                <div className="dce-signup-section-icon">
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
                      y="11"
                      width="18"
                      height="11"
                      rx="2"
                    />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>

                <div>
                  <h3>Account security</h3>
                  <p>Create a password for your account.</p>
                </div>

              </div>

              <div className="dce-signup-grid">

                {/* Password */}
                <div className="dce-signup-field">

                  <label htmlFor="password">
                    Password <span>*</span>
                  </label>

                  <div className="dce-signup-password-wrapper">

                    <input
                      id="password"
                      className="dce-signup-input dce-signup-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="dce-signup-password-toggle"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      <img
                        src={showPassword ? eye : eye_c}
                        alt=""
                      />
                    </button>

                  </div>
                </div>

                {/* Confirm Password */}
                <div className="dce-signup-field">

                  <label htmlFor="confirm_password">
                    Confirm Password <span>*</span>
                  </label>

                  <div className="dce-signup-password-wrapper">

                    <input
                      id="confirm_password"
                      className="dce-signup-input dce-signup-password"
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="Re-enter password"
                      value={cpassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="dce-signup-password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(
                          (previous) => !previous
                        )
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      <img
                        src={
                          showConfirmPassword ? eye : eye_c
                        }
                        alt=""
                      />
                    </button>

                  </div>

                  {cpassword && password !== cpassword && (
                    <span
                      className="dce-signup-field-error"
                      role="status"
                    >
                      Passwords do not match.
                    </span>
                  )}

                  {cpassword && password === cpassword && (
                    <span
                      className="dce-signup-field-success"
                      role="status"
                    >
                      Passwords match.
                    </span>
                  )}

                </div>

              </div>
            </section>

            {/* Examination Details */}
            <section className="dce-signup-section">

              <div className="dce-signup-section-heading">

                <div className="dce-signup-section-icon">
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
                    <path d="m22 10-10-5-10 5 10 5 10-5Z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    <path d="M22 10v6" />
                  </svg>
                </div>

                <div>
                  <h3>Examination details</h3>
                  <p>Select your course and batch timing.</p>
                </div>

              </div>

              <div className="dce-signup-grid">

                {/* Exam Type */}
                <div className="dce-signup-field">

                  <label htmlFor="exam_type">
                    Exam Type <span>*</span>
                  </label>

                  <select
                    id="exam_type"
                    name="exam_type"
                    className="dce-signup-select"
                    value={formData.exam_type}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select Exam Type
                    </option>

                    {examTypes.map((exam_type) => (
                      <option
                        key={exam_type.id}
                        value={exam_type.id}
                      >
                        {exam_type.name}
                      </option>
                    ))}

                  </select>

                </div>

                {/* Batch Time */}
                <div className="dce-signup-field">

                  <label htmlFor="banch_time">
                    Batch Time <span>*</span>
                  </label>

                  <select
                    id="banch_time"
                    name="banch_time"
                    className="dce-signup-select"
                    value={formData.banch_time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select Batch Time
                    </option>

                    {batchTimes.map((batchTime) => (
                      <option
                        key={batchTime}
                        value={batchTime}
                      >
                        {batchTime}
                      </option>
                    ))}

                  </select>

                </div>

              </div>
            </section>

            {/* Form Actions */}
            <div className="dce-signup-actions">

              <button
                type="button"
                className="dce-signup-reset"
                onClick={handleReset}
                disabled={loading}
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
                  <path d="M3 12a9 9 0 1 1 9 9" />
                  <path d="M3 12V5" />
                  <path d="M3 12h7" />
                </svg>

                Reset Form
              </button>

              <button
                type="submit"
                className="dce-signup-submit"
                disabled={loading}
              >
                {loading
                  ? "Creating Account..."
                  : "Create Account"}

                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>

              </button>

            </div>

            {/* Existing Account */}
            <div className="dce-signup-login-text">

              <span>Already have an account?</span>

              <button
                type="button"
                onClick={registration}
              >
                Sign In
              </button>

            </div>

          </form>

        </div>

        <footer className="dce-signup-footer">
          Dynamic Computer Education
          &middot; Online Examination System
        </footer>

      </main>
    </div>
  );
};

export default Signup;
