
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";
function SubmitComplaint() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Technical",
    "Cultural",
    "Sports",
    "Workshop",
    "Seminar",
    "Other",
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login first.");
          return;
        }

        const response = await fetch(
          `${API_URL}/api/events`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();
        console.log("EVENT DETAILS:", JSON.stringify(data.events, null, 2));

        if (response.ok) {
          setEvents(data.events || []);
        } else {
          setError(data.message || "Failed to load events.");
        }
      } catch (error) {
        console.error("Events error:", error);
        setError("Unable to connect to server.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title?.toLowerCase().includes(search.toLowerCase()) ||
      event.description?.toLowerCase().includes(search.toLowerCase()) ||
      event.venue?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    const isUpcoming =
      event.status === "Upcoming" &&
      new Date(event.eventDate) >= new Date(new Date().toDateString());

    return matchesSearch && matchesCategory && isUpcoming;
  });

  if (loading) {
    return (
      <main className="cc-submit-page">
        <div className="cc-submit-container">
          <div className="cc-submit-card">
            <h2>Loading college events...</h2>
            <p>Please wait.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cc-submit-page">
      <div className="cc-submit-container">

        <section className="cc-submit-heading">
          <div>
            <span className="cc-submit-eyebrow">
              STUDENT PORTAL / EVENT DISCOVERY
            </span>

            <h1>
              Explore <span>Events</span>
            </h1>

            <p>
              Discover exciting opportunities, participate in
              activities and make your campus life memorable.
            </p>
          </div>

          <div className="cc-submit-heading-icon">
            🎉
          </div>
        </section>

        {error && (
          <div className="cc-submit-message cc-submit-error">
            ⚠️ {error}
          </div>
        )}

        <div className="cc-submit-layout">

          <section className="cc-submit-card">
            <div className="cc-submit-card-heading">
              <div>
                <h2>Discover College Events</h2>
                <p>
                  Search and explore events happening on your campus.
                </p>
              </div>

              <span className="cc-submit-required">
                {filteredEvents.length} EVENTS FOUND
              </span>
            </div>

            <div className="cc-submit-field">
              <label>Search Events</label>
              <input
                type="text"
                placeholder="Search by event name, description or venue..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="cc-submit-field">
              <label>Filter by Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="cc-submit-empty">
                <div className="cc-submit-help-icon">📅</div>
                <h3>No events found</h3>
                <p>
                  Try changing your search or category.
                  New college events will appear here.
                </p>
              </div>
            ) : (
              <div className="cc-event-list">
                {filteredEvents.map((event) => (
                  <article
                    className="cc-event-card"
                    key={event._id}
                  >
                    <div className="cc-event-card-top">
                      <span className="cc-event-category">
                        {event.category}
                      </span>

                      <span className="cc-event-status">
                        Upcoming
                      </span>
                    </div>

                    <h3>{event.title}</h3>

                    <p>{event.description}</p>

                    <div className="cc-event-info">
                      <span>
                        📅 {new Date(event.eventDate).toLocaleDateString()}
                      </span>

                      <span>🕒 {event.startTime}</span>

                      <span>📍 {event.venue}</span>
                    </div>

                    <div className="cc-event-card-bottom">
                      <span>
                        Capacity: {event.capacity}
                      </span>

                      <Link
                        to={`/complaints/${event._id}`}
                        className="cc-submit-button cc-event-view-button"
                      >
                        View Event →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="cc-submit-sidebar">

            <div className="cc-submit-help-card">
              <div className="cc-submit-help-icon">💡</div>

              <h3>Explore Opportunities</h3>

              <ul>
                <li>Discover technical workshops and seminars.</li>
                <li>Participate in cultural activities.</li>
                <li>Explore sports and competitions.</li>
                <li>Find events matching your interests.</li>
                <li>Register before the deadline.</li>
              </ul>
            </div>

            <div className="cc-submit-process-card">
              <h3>How to Participate?</h3>

              <div className="cc-submit-process-step">
                <span>1</span>
                <div>
                  <strong>Explore Events</strong>
                  <small>Browse available college events.</small>
                </div>
              </div>

              <div className="cc-submit-process-step">
                <span>2</span>
                <div>
                  <strong>View Details</strong>
                  <small>Check date, venue and event information.</small>
                </div>
              </div>

              <div className="cc-submit-process-step">
                <span>3</span>
                <div>
                  <strong>Register</strong>
                  <small>Reserve your place in the event.</small>
                </div>
              </div>
            </div>

            <div className="cc-submit-support-card">
              <span>💙</span>
              <p>
                Every event is an opportunity to learn,
                connect and create memories.
              </p>
            </div>

          </aside>
        </div>
      </div>
    </main>
  );
}

export default SubmitComplaint;
