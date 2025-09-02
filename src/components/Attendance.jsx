import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const AttendancePage = ({ userEmail }) => {
  const { eventId } = useParams();
  const [attendees, setAttendees] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Event Manager
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/events">
                  Events
                </Link>
              </li>
              <li className="nav-item">
                <span className="nav-link">{userEmail}</span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="container mt-5">
        <h2>Attendance List</h2>

        {attendees.length === 0 ? (
          <p>No attendees registered yet.</p>
        ) : (
          <table className="table table-bordered mt-3">
            <thead>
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
                  <td>{attendee.userEmail}</td>
                  <td>{attendee.userPhone}</td>
                  <td>{attendee.comments}</td>
                  <td>{new Date(attendee.bookedAt).toLocaleString()}</td>
                  <td>{attendee.attendanceStatus || "absent"}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-success me-1"
                      onClick={() => handleStatusChange(attendee._id, "present")}
                    >
                      Present
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleStatusChange(attendee._id, "absent")}
                    >
                      Absent
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AttendancePage;
