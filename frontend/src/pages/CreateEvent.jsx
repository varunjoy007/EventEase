
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../api";
function CreateEvent() {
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
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

     const response = await fetch(`${API_URL}/api/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          capacity: Number(formData.capacity),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create event.");
      }

      alert("Event created successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="cc-submit-page">
      <div className="cc-submit-container">
        <section className="cc-submit-header">
          <span className="cc-admin-eyebrow-light">EVENTEASE</span>
          <h1>Create College Event</h1>
          <p>Fill in the details to publish a new college event.</p>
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

            <button type="submit" disabled={loading}>
              {loading ? "Creating Event..." : "Create Event"}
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

export default CreateEvent;
