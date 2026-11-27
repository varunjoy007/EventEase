
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../api";
function AdminComplaintDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchRegistrations = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first.");
        return;
      }

      const response = await fetch(
        `${API_URL}/api/registrations/event/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load registrations.");
      }

      setEvent(data.event);
      setRegistrations(data.registrations || []);
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, [id]);

  const handleAttendance = async (registrationId) => {
    try {
      setUpdatingId(registrationId);
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await fetch(
       `${API_URL}/api/registrations/attendance/${registrationId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to mark attendance.");
      }

      setMessage("Attendance marked successfully!");
      await fetchRegistrations();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUpdatingId("");
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const registeredCount = registrations.filter(
    (item) => item.status === "Registered"
  ).length;

  const attendedCount = registrations.filter(
    (item) => item.status === "Attended"
  ).length;

  const cancelledCount = registrations.filter(
    (item) => item.status === "Cancelled"
  ).length;

  if (loading) {
    return (
      <div className="cc-admin-detail-loading">
        <div className="cc-admin-detail-spinner"></div>
        <p>Loading event registrations...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="cc-admin-detail-page">
        <div className="cc-admin-detail-error">
          <h2>Event not available</h2>
          <p>{message || "Unable to find this event."}</p>
          <Link to="/admin/dashboard">
            Back to Organizer Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cc-admin-detail-page">
      <div className="cc-admin-detail-container">
        <Link
          to="/admin/dashboard"
          className="cc-admin-detail-back"
        >
          ← Back to Organizer Dashboard
        </Link>

        <div className="cc-admin-detail-header">
          <span>EVENT MANAGEMENT</span>
          <h1>Event Registrations</h1>
          
        </div>

        <div className="cc-admin-event-info">
          <h2>{event.title}</h2>

          <p>{event.description}</p>

          <div className="cc-admin-event-meta">
            <span>
              <strong>Category:</strong> {event.category}
            </span>

            <span>
              <strong>Date:</strong> {formatDate(event.eventDate)}
            </span>

            <span>
              <strong>Time:</strong> {event.startTime} - {event.endTime}
            </span>

            <span>
              <strong>Venue:</strong> {event.venue}
            </span>

            <span>
              <strong>Capacity:</strong> {event.capacity}
            </span>

            <span>
              <strong>Status:</strong> {event.status}
            </span>
          </div>
        </div>

        <div className="cc-admin-registration-stats">
          <div>
            <h3>{registrations.length}</h3>
            <p>Total Registrations</p>
          </div>

          <div>
            <h3>{registeredCount}</h3>
            <p>Registered</p>
          </div>

          <div>
            <h3>{attendedCount}</h3>
            <p>Attended</p>
          </div>

          <div>
            <h3>{cancelledCount}</h3>
            <p>Cancelled</p>
          </div>
        </div>

        {message && (
          <div className="cc-admin-registration-message">
            {message}
          </div>
        )}

        <section className="cc-admin-registration-section">
          <div className="cc-admin-registration-heading">
            <h2>Registered Students</h2>
            <span>{registrations.length} Students</span>
          </div>

          {registrations.length === 0 ? (
            <div className="cc-admin-registration-empty">
              <h3>No registrations yet</h3>
              <p>Students who register for this event will appear here.</p>
            </div>
          ) : (
            <div className="cc-admin-registration-table-wrapper">
              <table className="cc-admin-registration-table">
                <thead>
                  <tr>
                    <th>Sl. No.</th>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Student ID</th>
                    <th>Department</th>
                    <th>Registered On</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {registrations.map((registration, index) => (
                    <tr key={registration._id}>
                      <td>{index + 1}</td>

                      <td>
                        {registration.student?.name || "N/A"}
                      </td>

                      <td>
                        {registration.student?.email || "N/A"}
                      </td>

                      <td>
                        {registration.student?.studentId || "N/A"}
                      </td>

                      <td>
                        {registration.student?.department || "N/A"}
                      </td>

                      <td>
                        {formatDate(registration.registeredAt)}
                      </td>

                      <td>
                        <span
                          className={`cc-admin-registration-status ${(
                            registration.status || ""
                          ).toLowerCase()}`}
                        >
                          {registration.status}
                        </span>
                      </td>

                      <td>
                        {registration.status === "Registered" ? (
                          <button
                            className="cc-admin-attendance-btn"
                            onClick={() =>
                              handleAttendance(registration._id)
                            }
                            disabled={updatingId === registration._id}
                          >
                            {updatingId === registration._id
                              ? "Updating..."
                              : "Mark Attended"}
                          </button>
                        ) : registration.status === "Attended" ? (
                          <span className="cc-admin-attended-label">
                            Attendance Done
                          </span>
                        ) : (
                          <span>—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AdminComplaintDetails;
