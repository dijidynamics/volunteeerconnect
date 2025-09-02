import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faLocationDot, faClock, faExclamationCircle } from "@fortawesome/free-solid-svg-icons";

const EventDetail = () => {
    
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [comments, setComments] = useState("");

const [user, setUser] = useState(null);
const [userEmail, setUserEmail] = useState("");

  const [attendees, setAttendees] = useState([]);

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    const parsed = JSON.parse(storedUser);
    setUser(parsed); 
    setUserEmail(parsed.email); // 👈 FIX: now userEmail is not empty
  }
}, []);


  useEffect(() => {
    axios.get(`http://localhost:3001/api/events/${eventId}`)
      .then(res => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching event:", err);
        setLoading(false);
      });
  }, [eventId]);

// Fetch all attendees for this event
  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(
         `http://localhost:3001/api/bookings/attendance/${eventId}?adminEmail=${userEmail}`
        );
        setAttendees(res.data);
      } catch (err) {
        console.error(err);
        alert("You are not authorized to view this page.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [eventId, userEmail]);

  // Update attendance status
  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:3001/api/bookings/attendance/${bookingId}`,
        { status: newStatus, adminEmail: userEmail }
      );

      // Update state locally
      setAttendees((prev) =>
        prev.map((b) =>
          b._id === bookingId ? { ...b, attendanceStatus: newStatus } : b
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update attendance");
    }
  };

  if (loading) return <p>Loading attendees...</p>;



  const handleBooking = async (e) => {
  e.preventDefault();
  try {
    await axios.post("http://localhost:3001/api/bookings", {
      eventId,
      email,
      phone,
      comments
    });
    alert("✅ Booking successful!");
    setEmail(""); setPhone(""); setComments("");
  } catch (err) {
    console.error("Booking error:", err);
    alert("❌ Booking failed");
  }
};

  if (loading) return <p className="text-center my-5">Loading event...</p>;
  if (!event) return <p className="text-center my-5">❌ Event not found</p>;




  return (
    <div className="container my-5">
          <div className="mx-auto" style={{ maxWidth: "650px" }}>
      <div className="card shadow">
        <img
          src={`http://localhost:3001/uploads/${event.bannerImage}`}
          className="card-img-top"
          alt={event.title}
          style={{ height: "300px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h6 className="card-title">{event.title}</h6>
          <p className="card-text">{event.description}</p>
          <p className="card-text">
            <FontAwesomeIcon icon={faCalendarDays} /> {new Date(event.date).toLocaleDateString()} <br />
            <FontAwesomeIcon icon={faClock} /> {event.time} <br />
            <FontAwesomeIcon icon={faExclamationCircle} /> RSVP by: {new Date(event.rsvpDeadline).toLocaleDateString()} <br />
            <FontAwesomeIcon icon={faLocationDot} /> {event.address}
          </p>
        </div>

        {/* Google Map Preview */}
{event.address && (
  <div className="mt-3">
    <iframe
      title="Google Map"
      src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyCUxJX-un_9RtZTQChijsj6n_MBPxdNgEQ&q=${encodeURIComponent(event.address)}`}
      width="100%"
      height="250"
      style={{ border: 0, borderRadius: "8px" }}
      allowFullScreen
      loading="lazy"
    ></iframe>
  </div>
)}
      </div>
      <hr />
<h5>Book This Event</h5>
<form onSubmit={handleBooking}>
  <input type="email" placeholder="Your Email" required
    value={email} onChange={e => setEmail(e.target.value)} className="form-control mb-2" />
  <input type="tel" placeholder="Your Phone" required
    value={phone} onChange={e => setPhone(e.target.value)} className="form-control mb-2" />
  <textarea placeholder="Comments (optional)"
    value={comments} onChange={e => setComments(e.target.value)} className="form-control mb-2" />
  <button type="submit" className="btn btn-dark w-100">Book Event</button>
</form>

      </div>


  {user && user.email === event.createdByEmail ? (
  <>
  <h2>Attendance List</h2>

  {attendees.length === 0 ? (
      <p>No attendees registered yet.</p>
    ) : (
      <table className="table table-bordered mt-3">
        <thead className="d-none d-md-table-header-group">
          <tr>
            <th>User Email</th>
            <th>Phone</th>
            <th>Comments</th>
            <th>Registered At</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
      <tbody>
  {attendees.map((attendee) => (
    <tr key={attendee._id}>
      {/* Desktop view */}
      <td className="d-none d-md-table-cell">{attendee.userEmail}</td>
      <td className="d-none d-md-table-cell">{attendee.userPhone}</td>
      <td className="d-none d-md-table-cell">{attendee.comments}</td>
      <td className="d-none d-md-table-cell">
        {new Date(attendee.bookedAt).toLocaleString()}
      </td>
      <td className="d-none d-md-table-cell">
        {attendee.attendanceStatus === "present" ? (
          <span className="badge bg-success">Present</span>
        ) : attendee.attendanceStatus === "absent" ? (
          <span className="badge bg-danger">Absent</span>
        ) : (
          <span className="badge bg-secondary">Pending</span>
        )}
      </td>
      <td className="d-none d-md-table-cell">
        <button
          className="btn btn-sm btn-outline-secondary me-1"
          onClick={() => handleStatusChange(attendee._id, "present")}
        >
          Present
        </button>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => handleStatusChange(attendee._id, "absent")}
        >
          Absent
        </button>
      </td>

      {/* Mobile view */}
      <td className="d-md-none">
        <div><strong>Email:</strong> {attendee.userEmail}</div>
        <div><strong>Phone:</strong> {attendee.userPhone}</div>
        <div><strong>Registered At:</strong> {new Date(attendee.bookedAt).toLocaleString()}</div>
        <div>
          <strong>Status:</strong>{" "}
          {attendee.attendanceStatus === "present" ? (
            <span className="badge bg-success">Present</span>
          ) : attendee.attendanceStatus === "absent" ? (
            <span className="badge bg-danger">Absent</span>
          ) : (
            <span className="badge btn-outline-secondary">Pending</span>
          )}
        </div>
        <div><strong>Comments:</strong> {attendee.comments}</div>
        <div className="mt-2">
          <button
            className="btn btn-sm btn-outline-secondary" 
            onClick={() => handleStatusChange(attendee._id, "present")}
          >
            Present
          </button>
          <button
            className="btn  btn-sm btn-outline-secondary" 
            onClick={() => handleStatusChange(attendee._id, "absent")}
          >
            Absent
          </button>
        </div>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    )}
  </>
) : (
  <p className="text-danger text-center">⚠️ Please log in to view the attendance list.</p>
)}

    </div>
  );
};

export default EventDetail;
