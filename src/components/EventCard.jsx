import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import EventList from './EventList';

const EventCard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(location.state?.user || null);

    // ✅ Load user from localStorage if not in state
  useEffect(() => {
    if (!user) {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, [user]);

  return (
<div className="container mt-4">
  {/* Banner Section */}
<div className="container mt-4">
  {/* Banner Section 
  <div className="p-3 mb-4 text-light rounded" style={{ backgroundColor: '#FFD60A' }}>
    <div className="row align-items-center">
      <div className="col-12 col-md-8">
        <h1 className="mb-1 text-dark">🎉 Event Details</h1>
        <p className="mb-0 text-dark">Here you can find all the upcoming events and details.</p>
      </div>
       <div className="col-12 col-md-4 text-md-end mt-3 mt-md-0">
            {!user ? (
              <p className="text-dark fw-bold" style={{ fontSize: '0.95rem' }}>
                Please sign in with Google to create an event and manage attendance.
              </p>
            ) : user.role === 'admin' ? (
              <button
                className="btn btn-dark w-100 w-md-auto"
                style={{ borderRadius: '8px', fontWeight: '500' }}
                onClick={() => navigate('/createevent', { state: { user } })}
              >
                ➕ Create New Event
              </button>
            ) : (
              <p className="text-dark fw-bold" style={{ fontSize: '0.95rem' }}>
                You don’t have permission to create an event.
              </p>
            )}
          </div>
    </div>
  </div>*/}
    <section className="py-5 rounded" style={{ backgroundColor: "#FFD60A" }}>
      <div className="container text-center">
        <h1 className="display-4 fw-bold text-dark">
          🎉 Event Details
        </h1>
        <p className="lead text-dark">
          Here you can find all the upcoming events and details.
        </p>
        <div className="mt-4">
        {/*   <Link to="/signup" className="btn btn-dark btn-lg me-3">
            Get Started
          </Link>
          <Link to="/events" className="btn btn-outline-dark btn-lg">
            Browse Events
          </Link>*/}
      {!user ? (
              <p className="text-dark fw-bold" style={{ fontSize: '0.95rem' }}>
                Please sign in with Google to create an event and manage attendance.
              </p>
            ) : user.role === 'admin' ? (
              <button
                className="btn btn-outline-dark btn-lg"
                style={{ borderRadius: '8px', fontWeight: '500' }}
                onClick={() => navigate('/createevent', { state: { user } })}
              >
                ➕ Create New Event
              </button>
            ) : (
              <p className="text-dark fw-bold" style={{ fontSize: '0.95rem' }}>
                You don’t have permission to create an event.
              </p>
            )}


        </div>
      </div>
    </section>
  {/* Events Section */}
  <div className="d-flex justify-content-between align-items-start">
    <div style={{ flex: 1 }}>
     
       <EventList />

    </div>
  </div>
</div>




  <div className="d-flex justify-content-between align-items-start">
   

    {/* Right Side: User Info 
    {user && (
      <div className="card shadow p-3 ms-4" style={{ width: '250px', borderRadius: '12px' }}>
        <div className="text-center">
          <img
            src={user.picture}
            alt="Profile"
            className="rounded-circle mb-2"
            style={{ width: 70, height: 70 }}
          />
          <h5 className="fw-bold">{user.name}</h5>
          <p className="text-muted mb-1" style={{ fontSize: '0.9rem' }}>{user.email}</p>
          <span
            className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}
          >
            {user.role.toUpperCase()}
          </span>
        </div>
      </div>
    )} */}

  </div>
</div>

  );
};

export default EventCard;
