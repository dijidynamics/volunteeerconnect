import React, { useEffect, useState } from "react";
import axios from "axios";

const Reports = () => {
  const [events, setEvents] = useState([]);
  const [userEmail, setUserEmail] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [attendees, setAttendees] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Get logged-in user's email from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserEmail(parsed.email);
    }
  }, []);

  // ✅ Fetch events for this user
  useEffect(() => {
    if (!userEmail) return;

    const fetchEvents = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3001/api/events/eventlist/${userEmail}`
        );
        setEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    fetchEvents();
  }, [userEmail]);

  // ✅ Fetch attendees when selectedEvent changes
  useEffect(() => {
    if (!selectedEvent) return;

    const fetchAttendance = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:3001/api/bookings/attendance/${selectedEvent}?adminEmail=${userEmail}`
        );
        console.log("Fetched attendees:", res.data);
        setAttendees(res.data);
      } catch (err) {
        console.error(err);
        alert("You are not authorized to view this page.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [selectedEvent, userEmail]);

  return (
    <div className="container my-5">
      <h2>Your Events</h2>

      {/* ✅ Event Dropdown */}
      <select
        className="form-select"
        value={selectedEvent}
        onChange={(e) => setSelectedEvent(e.target.value)}
      >
        <option value="">Select an Event</option>
        {events.map((event) => (
          <option key={event._id} value={event.eventId || event._id}>
            {event.title || event.eventName}
          </option>
        ))}
      </select>

      {/* ✅ Show Attendees Table when event is selected */}
      {selectedEvent && (
        <div className="mt-4">
          <h4>Attendees List</h4>
          {loading ? (
            <p>Loading attendees...</p>
          ) : attendees.length === 0 ? (
            <p>No attendees found for this event.</p>
          ) : (
            <table className="table table-bordered mt-3">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Comments</th>
                  <th>Booked At</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendees.map((attendee) => (
                  <tr key={attendee._id}>
                    <td>{attendee.userEmail}</td>
                    <td>{attendee.userPhone}</td>
                    <td>{attendee.comments}</td>
                    <td>{new Date(attendee.bookedAt).toLocaleString()}</td>
           <td>
  <span
    className={`badge ${
      attendee.attendanceStatus === "present"
        ? "bg-success"
        : attendee.attendanceStatus === "absent"
        ? "bg-danger"
        : "bg-secondary"
    }`}
  >
    {attendee.attendanceStatus || "Pending"}
  </span>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default Reports;
