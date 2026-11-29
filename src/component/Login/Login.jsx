
import React, { useState } from "react";
import logo from "../../assets/logo.png";
import login from "../../assets/login.png";
import eye from "../../assets/eye.png";
import eye_c from "../../assets/eye_c.png";
import "../../css/Login.css";
import { useNavigate } from "react-router-dom";
import api from "../Dashboard/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loader from "../Header/Loader";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState("password");
  const [icon, setIcon] = useState(eye_c);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Existing password visibility functionality.
  const handleToggle = () => {
    if (type === "password") {
      setIcon(eye);
      setType("text");
    } else {
      setIcon(eye_c);
      setType("password");
    }
  };

  // Login submit functionality.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await api.post("/login", {
        username,
        password,
      });

      console.log(result.data.status);

      if (result.data.status === "Success") {
        localStorage.setItem("token", result.data.token);

        toast.success(result.data.message, {
          autoClose: 2000,
        });

        navigate("/Dashboard");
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

  // Existing registration navigation.
  const registration = () => {
    navigate("/signup");
  };

  return (
    <div className="dce-login-page">

      <Loader visible={loading} />

      <main className="dce-login-main">

        <div className="dce-login-card">

          {/* Left Branding Panel */}
          <section className="dce-login-brand-panel">

            <div className="dce-login-decoration dce-login-decoration-one" />
            <div className="dce-login-decoration dce-login-decoration-two" />

            <div className="dce-login-brand-content">

              <div className="dce-login-logo">
                <img
                  src={logo}
                  alt="Dynamic Computer Education"
                />
              </div>

              <span className="dce-login-eyebrow">
                Dynamic Computer Education
              </span>

              <h1 className="dce-login-brand-heading">
                Your journey to
                <span> success </span>
                starts here.
              </h1>

              <p className="dce-login-brand-description">
                Access your online examinations and take
                the next step in your learning journey.
              </p>

              {/* Existing Login Illustration */}
              <div className="dce-login-illustration">
                <img
                  src={login}
                  alt=""
                />
              </div>

              <div className="dce-login-features">

                <div className="dce-login-feature">
                  <span className="dce-login-feature-icon">
                    &#10003;
                  </span>
                  <span>Online examinations</span>
                </div>

                <div className="dce-login-feature">
                  <span className="dce-login-feature-icon">
                    &#10003;
                  </span>
                  <span>Easy examination experience</span>
                </div>

                <div className="dce-login-feature">
                  <span className="dce-login-feature-icon">
                    &#10003;
                  </span>
                  <span>Learn, practice and achieve</span>
                </div>

              </div>

              <div className="dce-login-brand-footer">
                DCE &middot; Online Examination System
              </div>

            </div>
          </section>

          {/* Right Login Panel */}
          <section className="dce-login-form-panel">

            <div className="dce-login-form-content">

              {/* Mobile Branding */}
              <div className="dce-login-mobile-brand">
                <img
                  src={logo}
                  alt="DCE Logo"
                />
                <span>Dynamic Computer Education</span>
              </div>

              <div className="dce-login-heading-icon">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <path d="m10 17 5-5-5-5" />
                  <path d="M15 12H3" />
                </svg>
              </div>

              <span className="dce-login-form-eyebrow">
                Student Examination Portal
              </span>

              <h2 className="dce-login-title">
                Welcome back!
              </h2>

              <p className="dce-login-subtitle">
                Sign in to start your examination.
              </p>

              <form
                className="dce-login-form"
                onSubmit={handleSubmit}
              >

                {/* Username */}
                <div className="dce-login-field">

                  <label htmlFor="username">
                    Username
                  </label>

                  <div className="dce-login-input-wrapper">

                    <span className="dce-login-input-icon">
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
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>

                    <input
                      id="username"
                      className="dce-login-input"
                      placeholder="Enter your username"
                      type="text"
                      name="mobile_number"
                      autoComplete="username"
                      value={username}
                      onChange={(e) =>
                        setUsername(e.target.value)
                      }
                    />

                  </div>
                </div>

                {/* Password */}
                <div className="dce-login-field">

                  <label htmlFor="password">
                    Password
                  </label>

                  <div className="dce-login-input-wrapper">

                    <span className="dce-login-input-icon">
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
                        <rect
                          x="3"
                          y="11"
                          width="18"
                          height="11"
                          rx="2"
                        />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </span>

                    <input
                      id="password"
                      className="dce-login-input dce-login-password"
                      placeholder="Enter your password"
                      type={type}
                      name="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                    />

                    <button
                      type="button"
                      className="dce-login-password-toggle"
                      onClick={handleToggle}
                      aria-label={
                        type === "password"
                          ? "Show password"
                          : "Hide password"
                      }
                    >
                      <img
                        src={icon}
                        alt=""
                      />
                    </button>

                  </div>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="dce-login-submit"
                  disabled={loading}
                >
                  <span>
                    {loading ? "Signing in..." : "Sign In"}
                  </span>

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

                {/* Divider */}
                <div className="dce-login-divider">
                  <span></span>
                  <p>New to DCE?</p>
                  <span></span>
                </div>

                {/* Registration Button */}
                <button
                  type="button"
                  className="dce-login-register"
                  onClick={registration}
                >
                  Create an account
                </button>

              </form>

              <div className="dce-login-footer">
                Dynamic Computer Education
                <br />
                Online Examination System
              </div>

            </div>
          </section>

        </div>

      </main>
    </div>
  );
};

export default Login;
