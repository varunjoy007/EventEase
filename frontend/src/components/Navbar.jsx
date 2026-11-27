
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const isAdmin = token && user?.role === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="cc-navbar">
      <div className="cc-nav-container">
        <Link
          to={isAdmin ? "/admin/dashboard" : "/"}
          className="cc-brand"
        >
          <span className="cc-brand-icon">🎓</span>
          <span>
            <strong>EventEase</strong>
            <small>College Event Management</small>
          </span>
        </Link>

        <nav className="cc-nav-links">
          <Link
            to={isAdmin ? "/admin/dashboard" : "/"}
            className="cc-nav-link"
          >
            Home
          </Link>

          {token && !isAdmin && (
            <>
              <Link to="/dashboard" className="cc-nav-link">
                Dashboard
              </Link>

              <Link to="/submit" className="cc-nav-link">
                Browse Events
              </Link>

              <Link to="/complaints" className="cc-nav-link">
                My Events
              </Link>
            </>
          )}

          {isAdmin && (
            <Link to="/admin/dashboard" className="cc-nav-link">
              Organizer Dashboard
            </Link>
          )}

          {!token && (
            <>
              <Link to="/login" className="cc-nav-link">
                Login
              </Link>

              <Link to="/register" className="cc-nav-register">
                Get Started →
              </Link>
            </>
          )}

          {token && (
            <button
              onClick={handleLogout}
              className="cc-nav-logout"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
