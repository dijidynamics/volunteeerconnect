import React, { useEffect, useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faLocationDot, faLink, faCopy, faClock, faExclamationCircle } from "@fortawesome/free-solid-svg-icons";

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:3001/api/events")
      .then(response => {
        setEvents(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching events:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center my-5">Loading events...</p>;

  return (
    <section className="container my-5">
      <h2 className="mb-4">🎉 Upcoming Events</h2>
      <div className="row">
        {events.map(event => (
<div className="col-12 col-md-4 mb-4" key={event._id}>
  <div className="card shadow h-100 eventlist">
    <img
      src={`http://localhost:3001/uploads/${event.bannerImage}`}
      className="card-img-top event-card-img"
      alt={event.title}
    />
    <div className="card-body">
      <h5 className="card-title">{event.title}</h5>
      <p className="card-text mb-2">
        <FontAwesomeIcon icon={faCalendarDays} style={{color:'#9C27B0'}}  /> {new Date(event.date).toLocaleDateString()} <br />
        <FontAwesomeIcon icon={faClock} style={{color:'#9C27B0'}}  /> {event.time} <br />
        <FontAwesomeIcon icon={faExclamationCircle} style={{color:'#9C27B0'}}  /> RSVP by: {new Date(event.rsvpDeadline).toLocaleDateString()} <br />
        <FontAwesomeIcon icon={faLocationDot} style={{color:'#9C27B0'}}  /> {event.address}
      </p>
{/* Google Map Embed */}
                {event.address && (
                  <div className="mt-3">
                    <iframe
                      title="Google Map"
                      src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyCUxJX-un_9RtZTQChijsj6n_MBPxdNgEQ&q=${encodeURIComponent(
                        event.address
                      )}`}
                      width="100%"
                      height="200"
                      style={{ border: 0, borderRadius: "8px" }}
                      allowFullScreen=""
                      loading="lazy"
                    ></iframe>
                  </div>
                )}
      {/* Event Link + Copy */}
      <div className="d-flex align-items-center mb-3 overflow-hidden">
        <FontAwesomeIcon icon={faLink} className="me-2" style={{color:'#9C27B0'}} />
        <a
          href={`${window.location.origin}/events/${event.eventId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-truncate"
          style={{ maxWidth: "70%", color:'#9C27B0' }}
        >
          {`${window.location.origin}/events/${event.eventId}`}
        </a>
        <button
          className="btn btn-sm btn-outline-secondary ms-2 flex-shrink-0"
          onClick={() => copyShareLink(event.eventId)}
          title="Copy link"
        >
          <FontAwesomeIcon icon={faCopy} />
        </button>
      </div>

    <a
  href={`${window.location.origin}/events/${event.eventId}`}
  target="_blank"
  rel="noopener noreferrer"
  className="btn btn-dark "
>
  <FontAwesomeIcon icon={faCalendarDays} /> Join Event
</a>
    </div>
  </div>
</div>

        ))}
      </div>
    </section>
  );
};

const copyShareLink = (eventId) => {
  const link = `${window.location.origin}/events/${eventId}`;
  navigator.clipboard.writeText(link)
    .then(() => alert("✅ Link copied to clipboard!"))
    .catch(() => alert("❌ Failed to copy link"));
};

export default EventList;
