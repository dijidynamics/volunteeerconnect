import React, { useState, useEffect } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, []);

 // Handle login success and send data to backend
  const handleLoginSuccess = async (credentialResponse) => {
    const decodedUser = jwtDecode(credentialResponse.credential);
   // console.log('Decoded User:', decodedUser);
    setUser(decodedUser); // Save decoded user info

    // Send user info to backend to save
   // Save user in backend
    const response = await fetch('http://localhost:3001/api/auth/save-user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        googleId: decodedUser.sub, // User's Google ID
        name: decodedUser.name,     // User's Name
        email: decodedUser.email,   // User's Email
        picture: decodedUser.picture // User's Profile Picture
      })
    });
    const savedUser = await response.json(); // includes role
    setUser(savedUser);

        // ✅ Save user in localStorage
  localStorage.setItem('user', JSON.stringify(savedUser));

    // ✅ Redirect to EventDetails with user info
    navigate('/eventcard', { state: { user: savedUser } });
  };


  // Handle logout
  const handleLogout = () => {
     setUser(null);
     localStorage.removeItem('user'); // ✅ Remove user from storage
     navigate('/');  // Redirect to home page after logout (or any other page)
  };


  return (
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link  className="navbar-brand fw-bold" href="#">Gathero</Link >

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarSupportedContent" 
          aria-controls="navbarSupportedContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/"  className="nav-link active" aria-current="page" href="#">Home</Link >
            </li>

            <li className="nav-item">
              <Link to="/eventcard"  className="nav-link" href="#">Event Details</Link >
            </li> 
           <li className="nav-item">
              <Link to="/reports"  className="nav-link" href="#">Reports</Link >
            </li>
          {/*  <li className='nav-item'>
              <Link to="/attendance" className='nav-link' href='#'>Attendance</Link>
            </li>*/}  

          </ul>
         {/* Right side */}
          <div className="d-flex">
              {/*  <Link className="btn btn-outline-light me-2" to="/signin">Sign In</Link>
            <Link className="btn btn-warning" to="/signup">Sign Up</Link>*/}
           
           {/*  {!user ? (
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  console.log(credentialResponse);
                  setUser(credentialResponse);
                }}
                onError={() => {
                  console.log("Login Failed");
                }}
              />
            ) : (
              <button className="btn btn-danger" onClick={() => setUser(null)}>Logout</button>
            )} */}

            {user ? (
              <>
              <span className='text-light me-3'>Welome, {user.name}</span>
              <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <GoogleLogin onSuccess={handleLoginSuccess} onError={() => console.log("Login Failed")}
              />
           
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
