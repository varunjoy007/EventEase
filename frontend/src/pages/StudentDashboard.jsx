
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";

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
            fetch(`${API_URL}/api/events`, { headers }),
            fetch(`${API_URL}/api/registrations/my-events`, {
              headers,
            }),
          ]);

        const eventData = await eventResponse.json();
        const registrationData = await registrationResponse.json();

        if (!eventResponse.ok) {
          throw new Error(
            eventData.message || "Failed to load events"
          );
        }

        if (!registrationResponse.ok) {
          throw new Error(
            registrationData.message ||
              "Failed to load registrations"
          );
        }

        setEvents(eventData.events || []);
        setRegistrations(registrationData.registrations || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const upcomingEvents = events.filter(
    (event) => event.status === "Upcoming"
  );

  const registeredCount = registrations.filter(
    (registration) => registration.status === "Registered"
  ).length;

  const attendedCount = registrations.filter(
    (registration) => registration.status === "Attended"
  ).length;

  if (loading) {
    return (
      <main className="cc-dashboard-page">
        <div className="cc-dashboard-container">
          <p>Loading dashboard...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="cc-dashboard-page">
      <div className="cc-dashboard-container">

        <section className="cc-dashboard-welcome">
          <div>
            <span className="cc-dashboard-eyebrow">
              STUDENT PORTAL
            </span>

            <h1>
              Welcome back,
              <br />
              {user?.name || "Student"}!
            </h1>

            <p>
              Discover exciting college events, explore new opportunities
              and make your campus experience memorable.
            </p>
          </div>

          <Link to="/submit" className="cc-dashboard-primary-btn">
            Explore Events
          </Link>
        </section>

        {error && (
          <div className="cc-dashboard-error">
            {error}
          </div>
        )}

        <section className="cc-dashboard-stats">

          <div className="cc-dashboard-stat-card">
            <h3>Upcoming Events</h3>
            <p>{upcomingEvents.length}</p>
          </div>

          <div className="cc-dashboard-stat-card">
            <h3>My Registrations</h3>
            <p>{registrations.length}</p>
          </div>

          <div className="cc-dashboard-stat-card">
            <h3>Registered</h3>
            <p>{registeredCount}</p>
          </div>

          <div className="cc-dashboard-stat-card">
            <h3>Attended</h3>
            <p>{attendedCount}</p>
          </div>

        </section>

        <section className="cc-dashboard-section">

          <div className="cc-dashboard-section-heading">
            <div>
              <span className="cc-dashboard-eyebrow">
                DISCOVER
              </span>

              <h2>Upcoming College Events</h2>

              <p>
                Find events that match your interests.
              </p>
            </div>

            <Link to="/submit">
              View All Events →
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (

            <div className="cc-dashboard-empty">
              <h3>No upcoming events</h3>

              <p>
                Check back later for exciting college events.
              </p>
            </div>

          ) : (

            <div className="cc-dashboard-event-grid">
              {upcomingEvents.slice(0, 3).map((event) => (

                <div
                  className="cc-dashboard-event-card"
                  key={event._id}
                >
                  <span className="cc-dashboard-event-category">
                    {event.category}
                  </span>

                  <h3>{event.title}</h3>

                  <p>{event.description}</p>

                  <div className="cc-dashboard-event-info">
                    <span>
                      📅{" "}
                      {new Date(
                        event.eventDate
                      ).toLocaleDateString()}
                    </span>

                    <span>
                      📍 {event.venue}
                    </span>
                  </div>

                  <Link to={`/complaints/${event._id}`}>
                    View Event →
                  </Link>
                </div>

              ))}
            </div>

          )}

        </section>

        <section className="cc-dashboard-section">

          <div className="cc-dashboard-section-heading">
            <div>
              <span className="cc-dashboard-eyebrow">
                YOUR ACTIVITY
              </span>

              <h2>My Recent Registrations</h2>
            </div>

            <Link to="/complaints">
              View All →
            </Link>
          </div>

          {registrations.length === 0 ? (

            <div className="cc-dashboard-empty">
              <h3>You haven't registered for any events yet</h3>

              <p>
                Explore upcoming events and register for your favourites.
              </p>
            </div>

          ) : (

            <div className="cc-dashboard-registration-list">
              {registrations.slice(0, 3).map((registration) => (

                <div
                  className="cc-dashboard-registration-card"
                  key={registration._id}
                >
                  <div>
                    <h3>
                      {registration.event?.title || "Event"}
                    </h3>

                    <p>
                      {registration.event?.category || ""}
                    </p>
                  </div>

                  <span>
                    {registration.status}
                  </span>

                  {registration.event?._id && (
                    <Link
                      to={`/complaints/${registration.event._id}`}
                    >
                      View Event →
                    </Link>
                  )}
                </div>

              ))}
            </div>

          )}

        </section>

      </div>
    </main>
  );
}

export default StudentDashboard;
