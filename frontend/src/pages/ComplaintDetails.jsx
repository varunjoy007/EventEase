
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../api";

function ComplaintDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [registering, setRegistering] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/events/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          setEvent(data.event || data);
        } else {
          setError(data.message || "Failed to load event");
        }
      } catch (error) {
        console.error(error);
        setError("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    try {
      setRegistering(true);
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await fetch(
       `${API_URL}/api/registrations/${id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Successfully registered for this event!");
      } else {
        setMessage(data.message || "Registration failed.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to server.");
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="cc-detail-loading">
        <div className="cc-detail-spinner"></div>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cc-detail-page">
        <div className="cc-detail-error">
          <h2>Unable to load event</h2>
          <p>{error}</p>
          <Link to="/submit" className="cc-detail-back">
            ← Back to Browse Events
          </Link>
        </div>
      </div>
    );
  }

  if (!event) return null;

  const eventDate = event.eventDate
    ? new Date(event.eventDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not specified";

  const deadline = event.registrationDeadline
    ? new Date(event.registrationDeadline).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not specified";

  const statusClass = event.status?.toLowerCase() || "upcoming";

  return (
    <div className="cc-detail-page">
      <div className="cc-detail-container">

        <Link to="/submit" className="cc-detail-back">
          ← Back to Browse Events
        </Link>

        {/* HEADER */}

        <div className="cc-detail-header">
          <div>
            <span className="cc-detail-eyebrow">
              EVENTEASE / EVENT DETAILS
            </span>

            <h1>Event Overview</h1>

            <p>
              Explore event information and register for your favourite
              college activities.
            </p>
          </div>

          <span className={`cc-detail-status ${statusClass}`}>
            {event.status || "Upcoming"}
          </span>
        </div>

        {/* MAIN GRID */}

        <div className="cc-detail-grid">

          <div className="cc-detail-main">

            {/* EVENT INFORMATION */}

            <section className="cc-detail-card">
              <div className="cc-detail-card-heading">
                <div>
                  <span className="cc-detail-small-label">
                    EVENT INFORMATION
                  </span>

                  <h2>{event.title}</h2>
                </div>

                <span className="cc-detail-id">
                  #{event._id?.slice(-6).toUpperCase()}
                </span>
              </div>

              <div className="cc-detail-info-grid">

                <div className="cc-detail-info">
                  <span>Category</span>
                  <strong>{event.category || "Not specified"}</strong>
                </div>

                <div className="cc-detail-info">
                  <span>Event Date</span>
                  <strong>{eventDate}</strong>
                </div>

                <div className="cc-detail-info">
                  <span>Start Time</span>
                  <strong>{event.startTime || "Not specified"}</strong>
                </div>

                <div className="cc-detail-info">
                  <span>End Time</span>
                  <strong>{event.endTime || "Not specified"}</strong>
                </div>

                <div className="cc-detail-info">
                  <span>Venue</span>
                  <strong>{event.venue || "Not specified"}</strong>
                </div>

                <div className="cc-detail-info">
                  <span>Maximum Participants</span>
                  <strong>{event.capacity || "Not specified"}</strong>
                </div>

                <div className="cc-detail-info">
                  <span>Registration Deadline</span>
                  <strong>{deadline}</strong>
                </div>

              </div>

              <div className="cc-detail-description">
                <h3>About This Event</h3>
                <p>
                  {event.description || "No event description available."}
                </p>
              </div>
            </section>

            {/* EVENT IMAGE */}

            <section className="cc-detail-card">
              <div className="cc-detail-section-title">
                <div className="cc-detail-section-icon">▧</div>

                <div>
                  <span className="cc-detail-small-label">
                    EVENT GALLERY
                  </span>

                  <h2>Event Image</h2>
                </div>
              </div>

              {event.image ? (
                <div className="cc-detail-image-container">
                  <img
                    src={
                      event.image.startsWith("http")
                        ? event.image
                        : `${API_URL}${event.image}`
                    }
                    alt={event.title}
                    className="cc-detail-image"
                  />
                </div>
              ) : (
                <div className="cc-detail-no-image">
                  No image available for this event.
                </div>
              )}
            </section>

            {/* EVENT INFORMATION */}

            <section className="cc-detail-card">
              <div className="cc-detail-section-title">
                <div className="cc-detail-section-icon">🎓</div>

                <div>
                  <span className="cc-detail-small-label">
                    EVENTEASE EXPERIENCE
                  </span>

                  <h2>Be Part of the Event</h2>
                </div>
              </div>

              <p className="cc-detail-ai-intro">
                Discover new opportunities, interact with other students
                and make unforgettable college memories by participating
                in this event.
              </p>
            </section>

          </div>

          {/* RIGHT SIDEBAR */}

          <aside className="cc-detail-sidebar">

            <section className="cc-detail-card">
              <div className="cc-detail-section-title">
                <div className="cc-detail-section-icon">📝</div>

                <div>
                  <span className="cc-detail-small-label">
                    STUDENT REGISTRATION
                  </span>

                  <h2>Join This Event</h2>
                </div>
              </div>

              <div className="cc-detail-admin-item">
                <span>Event Name</span>
                <strong>{event.title}</strong>
              </div>

              <div className="cc-detail-admin-item">
                <span>Event Status</span>
                <strong>{event.status || "Upcoming"}</strong>
              </div>

              <button
                type="button"
                className="cc-primary-btn"
                onClick={handleRegister}
                disabled={
                  registering ||
                  event.status === "Completed" ||
                  event.status === "Cancelled"
                }
                style={{
                  width: "100%",
                  marginTop: "20px",
                  border: "none",
                  cursor: "pointer",
                  opacity: registering ? 0.7 : 1,
                }}
              >
                {registering ? "Registering..." : "Register Now →"}
              </button>

              {message && (
                <p style={{ marginTop: "15px" }}>
                  {message}
                </p>
              )}
            </section>

            <section className="cc-detail-help-card">
              <div className="cc-detail-help-icon">?</div>

              <h3>Need assistance?</h3>

              <p>
                If you have questions about this event, contact
                your college event organizer.
              </p>

              <Link to="/complaints">
                View My Registered Events →
              </Link>
            </section>

          </aside>

        </div>
      </div>
    </div>
  );
}

export default ComplaintDetails;
