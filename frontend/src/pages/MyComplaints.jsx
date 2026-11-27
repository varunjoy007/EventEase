
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";
function MyComplaints() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const fetchRegistrations = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first.");
        return;
      }

      const response = await fetch(
       `${API_URL}/api/registrations/my-events`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setRegistrations(data.registrations || []);
      } else {
        setMessage(data.message || "Failed to fetch registrations.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      setMessage("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const registered = registrations.filter(
    (r) => r.status === "Registered"
  ).length;

  const attended = registrations.filter(
    (r) => r.status === "Attended"
  ).length;

  const filteredRegistrations = registrations.filter((registration) => {
    const event = registration.event;

    if (!event) return false;

    const matchesSearch =
      event.title?.toLowerCase().includes(search.toLowerCase()) ||
      event.category?.toLowerCase().includes(search.toLowerCase()) ||
      event.venue?.toLowerCase().includes(search.toLowerCase()) ||
      registration._id?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || registration.status === filter;

    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="cc-my-page">
        <div className="cc-my-loading">
          <div className="cc-my-spinner"></div>
          <p>Loading your registered events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cc-my-page">
      <div className="cc-my-container">

        <div className="cc-my-header">
          <div>
            <span className="cc-my-eyebrow">STUDENT PORTAL</span>
            <h1>My Registered Events</h1>
            <p>Track your registrations and stay updated on your college events.</p>
          </div>

          <Link to="/submit" className="cc-my-add-btn">
            <span>＋</span> Explore Events
          </Link>
        </div>

        {message && (
          <div className="cc-my-message">{message}</div>
        )}

        <div className="cc-my-stats">
          <div className="cc-my-stat">
            <div className="cc-my-stat-icon total">▤</div>
            <div>
              <p>Total Registrations</p>
              <h2>{registrations.length}</h2>
            </div>
          </div>

          <div className="cc-my-stat">
            <div className="cc-my-stat-icon pending-icon">◷</div>
            <div>
              <p>Registered</p>
              <h2>{registered}</h2>
            </div>
          </div>

          <div className="cc-my-stat">
            <div className="cc-my-stat-icon resolved-icon">✓</div>
            <div>
              <p>Attended</p>
              <h2>{attended}</h2>
            </div>
          </div>
        </div>

        <div className="cc-my-list-section">
          <div className="cc-my-list-heading">
            <div>
              <h2>Event Registration History</h2>
              <p>All events registered from your account</p>
            </div>

            <span className="cc-my-count">
              {filteredRegistrations.length} Records
            </span>
          </div>

          <div className="cc-my-toolbar">
            <div className="cc-my-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by event, category or venue..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="cc-my-filter"
            >
              <option value="All">All Status</option>
              <option value="Registered">Registered</option>
              <option value="Attended">Attended</option>
            </select>
          </div>

          {registrations.length === 0 ? (
            <div className="cc-my-empty">
              <div className="cc-my-empty-icon">▤</div>
              <h3>No registered events yet</h3>
              <p>You haven't registered for any college events. Explore events and reserve your place.</p>

              <Link to="/submit" className="cc-my-add-btn">
                Explore Your First Event
              </Link>
            </div>
          ) : filteredRegistrations.length === 0 ? (
            <div className="cc-my-empty">
              <h3>No matching events</h3>
              <p>Try changing your search or registration filter.</p>
            </div>
          ) : (
            <div className="cc-my-cards">
              {filteredRegistrations.map((registration) => {
                const event = registration.event;

                return (
                  <div className="cc-my-card" key={registration._id}>
                    <div className="cc-my-card-top">
                      <span className="cc-my-id">
                        Registration: #{registration._id.slice(-6).toUpperCase()}
                      </span>

                      <span
                        className={`cc-my-status ${registration.status
                          ?.toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {registration.status}
                      </span>
                    </div>

                    <h3>{event.title}</h3>

                    <div className="cc-my-meta">
                      <span>▣ {event.category}</span>
                      <span>📅 {new Date(event.eventDate).toLocaleDateString()}</span>
                    </div>

                    <p>{event.venue}</p>

                    <div className="cc-my-card-bottom">
                      <span className="cc-my-card-label">
                        Event Details
                      </span>

                      <Link
                        to={`/complaints/${event._id}`}
                        className="cc-my-view-btn"
                      >
                        View Event →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default MyComplaints;
