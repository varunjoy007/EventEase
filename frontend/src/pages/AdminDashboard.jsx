
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";

function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [registrationCounts, setRegistrationCounts] = useState({});
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/events`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load events.");
        }

        setEvents(data.events || []);

        const countResults = await Promise.all(
          (data.events || []).map(async (event) => {
            const registrationResponse = await fetch(
              `${API_URL}/api/registrations/event/${event._id}`,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            const registrationData =
              await registrationResponse.json();

            if (!registrationResponse.ok) {
              throw new Error(
                registrationData.message ||
                  "Unable to load registration counts."
              );
            }

            const activeCount = (
              registrationData.registrations || []
            ).filter((registration) =>
              ["Registered", "Attended"].includes(
                registration.status
              )
            ).length;

            return [event._id, activeCount];
          })
        );

        setRegistrationCounts(
          Object.fromEntries(countResults)
        );
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleDeleteEvent = async (eventId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event? All its registrations will also be deleted."
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/events/${eventId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete event."
        );
      }

      setEvents((previousEvents) =>
        previousEvents.filter(
          (event) => event._id !== eventId
        )
      );

      setRegistrationCounts((previousCounts) => {
        const updatedCounts = { ...previousCounts };
        delete updatedCounts[eventId];
        return updatedCounts;
      });

      alert("Event deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredEvents = events.filter((event) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      event.title?.toLowerCase().includes(searchText) ||
      event.category?.toLowerCase().includes(searchText) ||
      event.venue?.toLowerCase().includes(searchText);

    const matchesStatus =
      !statusFilter || event.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const upcomingEvents = events.filter(
    (event) => event.status === "Upcoming"
  ).length;

  const completedEvents = events.filter(
    (event) => event.status === "Completed"
  ).length;

  const cancelledEvents = events.filter(
    (event) => event.status === "Cancelled"
  ).length;

  if (loading) {
    return (
      <main className="cc-admin-page">
        <div className="cc-admin-container">
          <p>Loading events...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="cc-admin-page">
      <div className="cc-admin-container">

        <section className="cc-admin-welcome">
          <div>
            <span className="cc-admin-eyebrow-light">
              EVENTEASE ADMINISTRATION
            </span>

            <h1>Organizer Dashboard</h1>

            <p>
              Create, organize and manage college events from one place.
            </p>
          </div>

          <Link
            to="/admin/create-event"
            className="cc-admin-view-btn"
          >
            + Create Event
          </Link>
        </section>

        {message && (
          <div className="cc-admin-no-results">
            <p>{message}</p>
          </div>
        )}

        <section className="cc-admin-stats">

          <div className="cc-admin-stat-card">
            <h3>Total Events</h3>
            <p>{events.length}</p>
          </div>

          <div className="cc-admin-stat-card">
            <h3>Upcoming Events</h3>
            <p>{upcomingEvents}</p>
          </div>

          <div className="cc-admin-stat-card">
            <h3>Completed Events</h3>
            <p>{completedEvents}</p>
          </div>

          <div className="cc-admin-stat-card">
            <h3>Cancelled Events</h3>
            <p>{cancelledEvents}</p>
          </div>

        </section>

        <section className="cc-admin-table-panel">

          <div className="cc-admin-table-heading">
            <div>
              <span className="cc-admin-eyebrow-light">
                EVENT MANAGEMENT
              </span>

              <h2>All Events</h2>

              <p>
                Search and manage college events.
              </p>
            </div>

            <span className="cc-admin-total-label">
              {filteredEvents.length} Events
            </span>
          </div>

          <div className="cc-admin-filter-group">
            <label>Search Events</label>

            <input
              type="text"
              placeholder="Search by event name, category or venue..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="cc-admin-filter-group">
            <label>Event Status</label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {filteredEvents.length === 0 ? (

            <div className="cc-admin-no-results">
              <div>📅</div>

              <h3>No events found</h3>

              <p>
                {events.length === 0
                  ? "Create your first college event to get started."
                  : "Try changing your search or status filter."}
              </p>
            </div>

          ) : (

            <div className="cc-admin-table-scroll">
              <table className="cc-admin-table">

                <thead>
                  <tr>
                    <th>Event ID</th>
                    <th>Event Name</th>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Venue</th>
                    <th>Registrations</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEvents.map((event) => (

                    <tr key={event._id}>

                      <td>
                        <strong className="cc-admin-id">
                          #{event._id.slice(-6).toUpperCase()}
                        </strong>
                      </td>

                      <td className="cc-admin-title-cell">
                        {event.title}
                      </td>

                      <td>
                        {event.eventDate
                          ? new Date(
                              event.eventDate
                            ).toLocaleDateString()
                          : "Not set"}
                      </td>

                      <td>
                        {event.category}
                      </td>

                      <td>
                        {event.venue}
                      </td>

                      <td>
                        <strong className="cc-admin-registration-count">
                          {registrationCounts[event._id] ?? 0}
                        </strong>

                        <span> Students</span>
                      </td>

                      <td>
                        <span
                          className={`cc-admin-status cc-status-${(
                            event.status || "Upcoming"
                          )
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        >
                          {event.status || "Upcoming"}
                        </span>
                      </td>

                      <td>
                        <div className="cc-admin-action-buttons">

                          <Link
                            to={`/admin/complaints/${event._id}`}
                            className="cc-admin-view-btn"
                          >
                            View
                          </Link>

                          <Link
                            to={`/admin/edit-event/${event._id}`}
                            className="cc-admin-edit-btn"
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            className="cc-admin-delete-btn"
                            onClick={() =>
                              handleDeleteEvent(event._id)
                            }
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>
            </div>

          )}

        </section>

        <div className="cc-admin-footer-note">
          EventEase Administration · Manage events and create experiences.
        </div>

      </div>
    </main>
  );
}

export default AdminDashboard;
