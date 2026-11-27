
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import MyComplaints from "./pages/MyComplaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import AdminDashboard from "./pages/AdminDashboard";
import CreateEvent from "./pages/CreateEvent";
import EditEvent from "./pages/EditEvent";
import AdminComplaintDetails from "./pages/AdminComplaintDetails";

import "./App.css";

/* PROTECTED ROUTE */

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* ADMIN ROUTE */

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!user || user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

/* HOMEPAGE */

function Home() {
  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const isStudent = token && user?.role !== "admin";

  return (
    <main className="cc-home">

      {/* HERO SECTION */}

      <section className="cc-hero">
        <div className="cc-hero-container">

          <div className="cc-hero-content">

            <div className="cc-hero-badge">
              <span className="cc-badge-dot"></span>
              SMART CAMPUS EVENT MANAGEMENT
            </div>

            <h1>
              Discover Events.
              <br />
              Create <span>Memories.</span>
            </h1>

            <p className="cc-hero-description">
              Explore exciting college events, register online,
              connect with fellow students and make every campus
              moment memorable.
            </p>

            <div className="cc-hero-actions">

              {isStudent ? (
                <>
                  <Link to="/submit" className="cc-primary-btn">
                    Browse Events <span>→</span>
                  </Link>

                  <Link to="/complaints" className="cc-secondary-btn">
                    My Registered Events
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="cc-primary-btn">
                    Get Started <span>→</span>
                  </Link>

                  <Link to="/login" className="cc-secondary-btn">
                    Sign In
                  </Link>
                </>
              )}

            </div>

            <div className="cc-hero-trust">
              <span>✓ Discover College Events</span>
              <span>✓ Easy Online Registration</span>
              <span>✓ Track Your Participation</span>
            </div>

          </div>

          {/* HERO VISUAL */}

          <div className="cc-hero-visual">

            <div className="cc-visual-glow"></div>

            <div className="cc-dashboard-preview">

              <div className="cc-preview-top">
                <div>
                  <span className="cc-preview-label">
                    EVENTEASE OVERVIEW
                  </span>

                  <h3>Your Campus, Your Events</h3>
                </div>

                <div className="cc-preview-icon">🎓</div>
              </div>

              <div className="cc-preview-stats">

                <div className="cc-preview-stat">
                  <span>🔍</span>
                  <div>
                    <strong>Discover</strong>
                    <small>Explore upcoming events</small>
                  </div>
                </div>

                <div className="cc-preview-stat">
                  <span>📝</span>
                  <div>
                    <strong>Register</strong>
                    <small>Reserve your participation</small>
                  </div>
                </div>

                <div className="cc-preview-stat">
                  <span>🎉</span>
                  <div>
                    <strong>Participate</strong>
                    <small>Enjoy campus activities</small>
                  </div>
                </div>

              </div>

              <div className="cc-preview-bottom">
                <div className="cc-preview-status">
                  <span className="cc-status-dot"></span>
                  Your college events, one platform
                </div>

                <span className="cc-preview-arrow">↗</span>
              </div>

            </div>

            <div className="cc-floating-card cc-floating-ai">
              <span className="cc-floating-icon">🤖</span>
              <div>
                <strong>Smart Discovery</strong>
                <small>Find events easily</small>
              </div>
            </div>

            <div className="cc-floating-card cc-floating-check">
              <span>✨</span>
              <div>
                <strong>Stay Updated</strong>
                <small>Never miss an event</small>
              </div>
            </div>

          </div>
        </div>

        <div className="cc-hero-decoration"></div>
      </section>

      {/* FEATURES */}

      <section className="cc-features">

        <div className="cc-section-heading">
          <span className="cc-section-tag">WHY EVENTEASE?</span>

          <h2>
            Campus events.
            <span> Smarter experiences.</span>
          </h2>

          <p>
            Everything you need to discover, register and
            participate in college events in one place.
          </p>
        </div>

        <div className="cc-feature-grid">

          <div className="cc-feature-card">
            <div className="cc-feature-icon cc-icon-blue">
              🔍
            </div>

            <h3>Explore Events</h3>

            <p>
              Discover technical, cultural, sports and other
              exciting events happening on your campus.
            </p>

            <span className="cc-feature-number">01</span>
          </div>

          <div className="cc-feature-card">
            <div className="cc-feature-icon cc-icon-purple">
              📝
            </div>

            <h3>Easy Registration</h3>

            <p>
              Register for your favourite college events
              through a simple and convenient process.
            </p>

            <span className="cc-feature-number">02</span>
          </div>

          <div className="cc-feature-card">
            <div className="cc-feature-icon cc-icon-green">
              📊
            </div>

            <h3>Track Participation</h3>

            <p>
              View your registered events and keep track
              of your participation and attendance.
            </p>

            <span className="cc-feature-number">03</span>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="cc-how">

        <div className="cc-section-heading">
          <span className="cc-section-tag">SIMPLE PROCESS</span>

          <h2>How EventEase Works</h2>

          <p>
            Three simple steps to enjoy your college events.
          </p>
        </div>

        <div className="cc-process-grid">

          <div className="cc-process-card">
            <div className="cc-process-number">01</div>
            <div className="cc-process-icon">🔍</div>

            <h3>Discover</h3>

            <p>
              Browse upcoming college events and find
              activities that interest you.
            </p>
          </div>

          <div className="cc-process-connector">→</div>

          <div className="cc-process-card">
            <div className="cc-process-number">02</div>
            <div className="cc-process-icon">📝</div>

            <h3>Register</h3>

            <p>
              Select your favourite event and complete
              your online registration.
            </p>
          </div>

          <div className="cc-process-connector">→</div>

          <div className="cc-process-card">
            <div className="cc-process-number">03</div>
            <div className="cc-process-icon">🎉</div>

            <h3>Participate</h3>

            <p>
              Attend the event, enjoy the experience
              and create unforgettable memories.
            </p>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="cc-cta">
        <div className="cc-cta-content">

          <span className="cc-cta-tag">
            YOUR CAMPUS ADVENTURE STARTS HERE
          </span>

          <h2>
            Make every
            <br />
            campus moment count.
          </h2>

          <p>
            Discover exciting opportunities, meet new people
            and be part of something amazing.
          </p>

          {!isStudent && (
            <Link to="/register" className="cc-cta-btn">
              Join EventEase <span>→</span>
            </Link>
          )}

          {isStudent && (
            <Link to="/submit" className="cc-cta-btn">
              Explore Events <span>→</span>
            </Link>
          )}

        </div>

        <div className="cc-cta-decoration">🎓</div>
      </section>

      {/* FOOTER */}

      <footer className="cc-footer">

        <div className="cc-footer-main">

          <div className="cc-footer-brand">
            <h2>🎓 EventEase</h2>

            <p>
              Bringing your campus community together
              through exciting college events.
            </p>
          </div>

          <div className="cc-footer-links">
            <h4>Quick Links</h4>

            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

          <div className="cc-footer-links">
            <h4>Student Portal</h4>

            <Link to="/dashboard">Dashboard</Link>
            <Link to="/submit">Browse Events</Link>
            <Link to="/complaints">My Registered Events</Link>
          </div>

        </div>

        <div className="cc-footer-bottom">
          <span>© 2026 EventEase. All rights reserved.</span>
          <span>Built for a better campus experience.</span>
        </div>

      </footer>

    </main>
  );
}

/* MAIN APP */

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* PUBLIC ROUTES */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* STUDENT ROUTES */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/submit"
          element={
            <ProtectedRoute>
              <SubmitComplaint />
            </ProtectedRoute>
          }
        />

        <Route
          path="/complaints"
          element={
            <ProtectedRoute>
              <MyComplaints />
            </ProtectedRoute>
          }
        />

        <Route
          path="/complaints/:id"
          element={
            <ProtectedRoute>
              <ComplaintDetails />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ROUTES */}

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/create-event"
          element={
            <AdminRoute>
              <CreateEvent />
            </AdminRoute>
          }
        />
<Route
  path="/admin/edit-event/:id"
  element={
    <AdminRoute>
      <EditEvent />
    </AdminRoute>
  }
/>

        <Route
          path="/admin/complaints/:id"
          element={
            <AdminRoute>
              <AdminComplaintDetails />
            </AdminRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
