import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Footer from "./components/Footer";
import EventCard from "./components/EventCard";
import Signin from "./pages/Signin";
import Createevent from "./components/Createevent";
import EventDetail from "./components/EventDetail";
import AttendancePage from "./components/Attendance";
import Reports from "./components/Reports";




const App = () => {
  return (
    <GoogleOAuthProvider clientId="914660354055-cihh506of2cheard2ik1sc64thdphof0.apps.googleusercontent.com">
<Router>
  <Navbar />
    <div className="container my-4">
    <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/signin" element={<Signin />} />
     <Route path="/signup" element={<Signup />} />
     <Route path="/eventcard" element={<EventCard />} />
     <Route path="/createevent" element={<Createevent />} />
     <Route path="/events/:eventId" element={<EventDetail />} />
     <Route path="/attendance" element={<AttendancePage />} />
     <Route path="/reports" element={<Reports />} />
    </Routes>
    </div>    
    <Footer />
</Router>
</GoogleOAuthProvider>
  )
}
export default App


