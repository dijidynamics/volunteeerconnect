import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faLocationDot } from "@fortawesome/free-solid-svg-icons";

const SampleEvents = () => {
  const events = [
    {
      title: "Tech Conference 2025",
      date: "Oct 15, 2025",
      location: "Dubai, UAE",
      image: "/banner01.jpg",
    },
    {
      title: "Music Festival",
      date: "Nov 5, 2025",
      location: "London, UK",
      image: "/banner03.jpg",
    },
    {
      title: "Startup Meetup",
      date: "Dec 10, 2025",
      location: "San Francisco, USA",
      image: "/banner02.jpg",
    },
  ];

  return (
    <section className="container my-5">
      <h2 className="text-center mb-4">🎉 Popular Events</h2>
      <p className="text-center text-muted mb-5">
  These are just sample events to show how your real events will look!
</p>
      <div className="row">
        {events.map((event, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 shadow">
              <img src={event.image} className="card-img-top" style={{height:"200px", objectFit:"cover"}} alt={event.title} />
              <div className="card-body">
                <h5 className="card-title">{event.title}</h5>
                <p className="card-text">
                 <FontAwesomeIcon icon={faCalendarDays} /> {event.date} <br /> 
                 <FontAwesomeIcon icon={faLocationDot} /> {event.location}
                </p>
                <button className="btn btn-dark"> <FontAwesomeIcon icon={faCalendarDays} /> Join Event</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SampleEvents;
