
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function StudentDashboard() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login again.");
          return;
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [eventResponse, registrationResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/events", { headers }),
            fetch("http://localhost:5000/api/registrations/my-events", {
              headers,
            }),
          ]);

        const eventData = await eventResponse.json();
        const registrationData = await registrationResponse.json();

        if (!eventResponse.ok) {
          throw new Error(eventData.message || "Failed to load events");
        }

        if (!registrationResponse.ok) {
          throw new Error(
            registrationData.message || "Failed to load registrations"
          );
        }

        setEvents(eventData.events || []);
        setRegistrations(
          registrationData.registrations || []
        );
      } catch (error) {
        console.error("Dashboard error:", error);
        setError(error.message || "Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const upcomingEvents = events.filter(
    (event) =>
      event.status === "Upcoming" &&
      new Date(event.eventDate) >= new Date(new Date().toDateString())
  );

  const attendedEvents = registrations.filter(
    (registration) => registration.status === "Attended"
  );

  const registeredEvents = registrations.filter(
    (registration) => registration.status === "Registered"
  );

  const recentEvents = upcomingEvents.slice(0, 5);

  if (loading) {
    return (
      <div className="cc-student-page">
        <div className="cc-student-loading">
          <div className="cc-student-spinner"></div>
          <h2>Preparing your dashboard...</h2>
          <p>Please wait while we load your events.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="cc-student-page">
      <div className="cc-student-container">

        <section className="cc-student-welcome">
          <div className="cc-welcome-content">
            <span className="cc-student-eyebrow">
              STUDENT PORTAL
            </span>

            <h1>
              Welcome back,
              <br />
              <span>{user?.name || "Student"}!</span>
            </h1>

            <p>
              Discover exciting college events, explore new
              opportunities and make your campus life memorable.
            </p>

            <div className="cc-welcome-actions">
              <Link to="/submit" className="cc-student-primary-btn">
                + Explore Events
              </Link>

              <Link to="/complaints" className="cc-student-outline-btn">
                My Registered Events →
              </Link>
            </div>
          </div>

          <div className="cc-welcome-art">
            <div className="cc-welcome-circle"></div>
            <div className="cc-welcome-emoji">🎉</div>

            <div className="cc-welcome-floating">
              <span>✨</span>
              <div>
                <strong>Discover. Participate.</strong>
                <small>Make campus memories</small>
              </div>
            </div>
          </div>
        </section>

        {error && (
          <div className="cc-student-error">
            <span>⚠️</span>
            {error}
          </div>
        )}

        <section className="cc-student-stats-section">
          <div className="cc-student-section-heading">
            <div>
              <span className="cc-student-eyebrow">
                OVERVIEW
              </span>
              <h2>Your Event Statistics</h2>
              <p>Keep track of your college event activities.</p>
            </div>
          </div>

          <div className="cc-student-stats-grid">
            <div className="cc-student-stat-card cc-stat-total">
              <div className="cc-stat-top">
                <span>Available Events</span>
                <div className="cc-stat-icon">📅</div>
              </div>
              <h3>{upcomingEvents.length}</h3>
              <p>Upcoming college events</p>
            </div>

            <div className="cc-student-stat-card cc-stat-pending">
              <div className="cc-stat-top">
                <span>Registered</span>
                <div className="cc-stat-icon">🎟️</div>
              </div>
              <h3>{registeredEvents.length}</h3>
              <p>Events you're registered for</p>
            </div>

            <div className="cc-student-stat-card cc-stat-progress">
              <div className="cc-stat-top">
                <span>Attended</span>
                <div className="cc-stat-icon">🎓</div>
              </div>
              <h3>{attendedEvents.length}</h3>
              <p>Events you have attended</p>
            </div>

            <div className="cc-student-stat-card cc-stat-resolved">
              <div className="cc-stat-top">
                <span>Total Activities</span>
                <div className="cc-stat-icon">✨</div>
              </div>
              <h3>{registrations.length}</h3>
              <p>Your registration records</p>
            </div>
          </div>
        </section>

        <section className="cc-student-quick-actions">
          <div className="cc-student-section-heading">
            <div>
              <span className="cc-student-eyebrow">
                QUICK ACCESS
              </span>
              <h2>What would you like to do?</h2>
            </div>
          </div>

          <div className="cc-quick-grid">
            <Link to="/submit" className="cc-quick-card">
              <div className="cc-quick-icon cc-quick-purple">
                📅
              </div>
              <div>
                <h3>Browse Events</h3>
                <p>Discover and register for college events.</p>
              </div>
              <span className="cc-quick-arrow">→</span>
            </Link>

            <Link to="/complaints" className="cc-quick-card">
              <div className="cc-quick-icon cc-quick-purple">
                🎟️
              </div>
              <div>
                <h3>My Registered Events</h3>
                <p>View your event registration history.</p>
              </div>
              <span className="cc-quick-arrow">→</span>
            </Link>
          </div>
        </section>

        <section className="cc-student-recent-section">
          <div className="cc-student-recent-header">
            <div>
              <span className="cc-student-eyebrow">
                DISCOVER
              </span>
              <h2>Upcoming Events</h2>
              <p>Explore the latest events happening on campus.</p>
            </div>

            {upcomingEvents.length > 0 && (
              <Link to="/submit" className="cc-student-view-all">
                View All →
              </Link>
            )}
          </div>

          {recentEvents.length === 0 ? (
            <div className="cc-student-empty">
              <div className="cc-empty-icon">📅</div>
              <h3>No upcoming events</h3>
              <p>
                There are currently no upcoming events.
                Please check again later.
              </p>
            </div>
          ) : (
            <div className="cc-student-complaint-list">
              {recentEvents.map((event) => (
                <article
                  className="cc-student-complaint"
                  key={event._id}
                >
                  <div className="cc-complaint-main">
                    <div className="cc-complaint-icon">
                      🎉
                    </div>

                    <div className="cc-complaint-info">
                      <h3>{event.title}</h3>

                      <p>
                        {event.category}
                        <span> • </span>
                        {event.venue}
                      </p>

                      <small>
                        Date:{" "}
                        {new Date(event.eventDate).toLocaleDateString()}
                        {" • "}
                        Time: {event.startTime}
                      </small>
                    </div>
                  </div>

                  <div className="cc-complaint-actions">
                    <span className="cc-student-status cc-status-in-progress">
                      Upcoming
                    </span>

                    <Link
                      to={`/complaints/${event._id}`}
                      className="cc-student-view-btn"
                    >
                      View Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="cc-student-footer-note">
          <span>💙</span>
          Discover opportunities and make the most of your campus life.
        </div>

      </div>
    </main>
  );
}

export default StudentDashboard;
