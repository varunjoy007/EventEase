
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://campuscare-waov.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setMessage("Login successful! Redirecting...");

        setTimeout(() => {
          if (data.user.role === "admin") {
            navigate("/admin/dashboard");
          } else {
            navigate("/dashboard");
          }
        }, 500);
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cc-login-page">

      <div className="cc-login-wrapper">

        {/* LEFT BRANDING PANEL */}

        <div className="cc-login-brand">
          <Link to="/" className="cc-login-logo">
            <span className="cc-login-logo-icon">C</span>
            CampusCare
          </Link>

          <div className="cc-login-brand-content">
            <span className="cc-login-tag">CAMPUS SUPPORT PORTAL</span>

            <h1>
              Your Voice.
              <br />
              Your Campus.
              <br />
              <span>Our Responsibility.</span>
            </h1>

            <p>
              Report campus issues, track complaint progress and
              stay connected with your college administration.
            </p>

            <div className="cc-login-feature">
              <span>✓</span>
              Easy complaint submission
            </div>

            <div className="cc-login-feature">
              <span>✓</span>
              Real-time complaint tracking
            </div>

            <div className="cc-login-feature">
              <span>✓</span>
              AI-powered category prediction
            </div>
          </div>

          <div className="cc-login-brand-footer">
            Making campus life better, one complaint at a time.
          </div>
        </div>

        {/* RIGHT LOGIN PANEL */}

        <div className="cc-login-form-panel">

          <div className="cc-login-form-content">

            <div className="cc-login-mobile-logo">
              <span className="cc-login-logo-icon">C</span>
              CampusCare
            </div>

            <span className="cc-login-welcome">WELCOME BACK</span>

            <h2>Sign in to your account</h2>

            <p className="cc-login-subtitle">
              Enter your credentials to continue.
            </p>

            <form onSubmit={handleSubmit}>

              <label htmlFor="login-email">Email Address</label>

              <div className="cc-login-input">
                <span>✉</span>
                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your college email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label htmlFor="login-password">Password</label>

              <div className="cc-login-input">
                <span>♙</span>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="cc-login-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <button
                type="submit"
                className="cc-login-submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In →"}
              </button>

            </form>

            {message && (
              <div
                className={`cc-login-message ${
                  message.includes("successful") ? "success" : "error"
                }`}
              >
                {message}
              </div>
            )}

            <div className="cc-login-register">
              Don't have an account?{" "}
              <Link to="/register">Create an account</Link>
            </div>

            <div className="cc-login-security">
              <span>🔒</span>
              Your account information is securely protected.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
