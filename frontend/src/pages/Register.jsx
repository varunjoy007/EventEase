
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    department: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://campuscare-waov.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Registration successful! 🎉 You can now login.");

        setFormData({
          name: "",
          email: "",
          studentId: "",
          department: "",
          password: "",
        });
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cc-register-page">

      <div className="cc-register-wrapper">

        {/* LEFT BRANDING PANEL */}

        <div className="cc-register-brand">

          <Link to="/" className="cc-register-logo">
            <span className="cc-register-logo-icon">C</span>
            CampusCare
          </Link>

          <div className="cc-register-brand-content">

            <span className="cc-register-tag">
              JOIN YOUR CAMPUS COMMUNITY
            </span>

            <h1>
              A Better Campus
              <br />
              Starts With
              <br />
              <span>Your Voice.</span>
            </h1>

            <p>
              Create your account and become part of a smarter,
              more connected campus complaint management system.
            </p>

            <div className="cc-register-feature">
              <span>✓</span>
              Report campus issues easily
            </div>

            <div className="cc-register-feature">
              <span>✓</span>
              Track every complaint
            </div>

            <div className="cc-register-feature">
              <span>✓</span>
              Stay updated with admin responses
            </div>

          </div>

          <div className="cc-register-brand-footer">
            Your campus. Your concerns. Our commitment.
          </div>

        </div>

        {/* RIGHT REGISTRATION FORM */}

        <div className="cc-register-form-panel">

          <div className="cc-register-form-content">

            <div className="cc-register-mobile-logo">
              <span className="cc-register-logo-icon">C</span>
              CampusCare
            </div>

            <span className="cc-register-welcome">
              GET STARTED
            </span>

            <h2>Create your account</h2>

            <p className="cc-register-subtitle">
              Fill in your student details to get started.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="cc-register-field">
                <label htmlFor="reg-name">Full Name</label>
                <input
                  id="reg-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="cc-register-field">
                <label htmlFor="reg-email">College Email</label>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your college email"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="cc-register-two-fields">

                <div className="cc-register-field">
                  <label htmlFor="reg-student-id">Student ID</label>
                  <input
                    id="reg-student-id"
                    type="text"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    placeholder="Student ID"
                    required
                  />
                </div>

                <div className="cc-register-field">
                  <label htmlFor="reg-department">Department</label>
                  <input
                    id="reg-department"
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Department"
                    required
                  />
                </div>

              </div>

              <div className="cc-register-field">
                <label htmlFor="reg-password">Password</label>

                <div className="cc-register-password">
                  <input
                    id="reg-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="cc-register-submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account →"}
              </button>

            </form>

            {message && (
              <div
                className={`cc-register-message ${
                  message.includes("successful") ? "success" : "error"
                }`}
              >
                {message}
              </div>
            )}

            <div className="cc-register-login">
              Already have an account?{" "}
              <Link to="/login">Login here</Link>
            </div>

            <div className="cc-register-security">
              🔒 Your information is securely protected.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
