
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    venue: "",
    capacity: "",
    registrationDeadline: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:5000/api/events/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load event.");
        }

        const event = data.event;

        setFormData({
          title: event.title || "",
          description: event.description || "",
          category: event.category || "",
          eventDate: event.eventDate
            ? event.eventDate.slice(0, 10)
            : "",
          startTime: event.startTime || "",
          endTime: event.endTime || "",
          venue: event.venue || "",
          capacity: event.capacity ?? "",
          registrationDeadline: event.registrationDeadline
            ? event.registrationDeadline.slice(0, 10)
            : "",
        });
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/events/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            capacity: Number(formData.capacity),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update event.");
      }

      alert("Event updated successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="cc-submit-page">
        <div className="cc-submit-container">
          <p>Loading event details...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="cc-submit-page">
      <div className="cc-submit-container">

        <section className="cc-submit-header">
          <span className="cc-admin-eyebrow-light">
            EVENTEASE ADMINISTRATION
          </span>

          <h1>Edit College Event</h1>

          <p>Update the details of your college event.</p>
        </section>

        <section className="cc-submit-form-card">

          {message && <p>{message}</p>}

          <form onSubmit={handleSubmit}>

            <div className="cc-submit-form-group">
              <label>Event Name</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter event name"
                required
              />
            </div>

            <div className="cc-submit-form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your event"
                required
              />
            </div>

            <div className="cc-submit-form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="Technical">Technical</option>
                <option value="Cultural">Cultural</option>
                <option value="Sports">Sports</option>
                <option value="Workshop">Workshop</option>
                <option value="Seminar">Seminar</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="cc-submit-form-group">
              <label>Event Date</label>
              <input
                type="date"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cc-submit-form-group">
              <label>Start Time</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cc-submit-form-group">
              <label>End Time</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
              />
            </div>

            <div className="cc-submit-form-group">
              <label>Venue</label>
              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                placeholder="Enter event venue"
                required
              />
            </div>

            <div className="cc-submit-form-group">
              <label>Maximum Participants</label>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                min="1"
                placeholder="Enter participant capacity"
                required
              />
            </div>

            <div className="cc-submit-form-group">
              <label>Registration Deadline</label>
              <input
                type="date"
                name="registrationDeadline"
                value={formData.registrationDeadline}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" disabled={saving}>
              {saving ? "Updating Event..." : "Save Changes"}
            </button>

            <Link to="/admin/dashboard">
              Back to Organizer Dashboard
            </Link>

          </form>
        </section>
      </div>
    </main>
  );
}

export default EditEvent;
