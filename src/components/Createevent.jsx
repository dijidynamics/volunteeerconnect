import { useEffect, useState } from 'react'; 
import { useNavigate } from 'react-router-dom';

const Createevent = () => {
  const [user, setUser] = useState(null);
    const [guestLimit, setGuestLimit] = useState("");
  const [customLimit, setCustomLimit] = useState("");
  const [eventTitle, setEventTitle] = useState("");
  const [eventDesc, setEventDesc] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventRSVPDate, setRSVPDate] = useState("");
  const [eventBannerimg, setEventBannerImage] = useState("");
  const [eventAddress, setEventAddress] = useState("");
  const [errors, setErrors] = useState({});
const [bannerFile, setBannerFile] = useState(null); 


const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

const validateForm = () => {
  const newErrors = {};

  if (!eventTitle.trim()) newErrors.eventTitle = "Title is required";
  if (!eventDesc.trim()) newErrors.eventDesc = "Description is required";
  if (!eventDate) newErrors.eventDate = "Date is required";
  if (!eventTime) newErrors.eventTime = "Time is required";
  if (!eventRSVPDate) newErrors.eventRSVPDate = "RSVP date is required";
  if (!eventBannerimg) newErrors.eventBannerimg = "Banner image is required";
  if (!guestLimit) {
    newErrors.guestLimit = "Guest limit is required";
  } else if (guestLimit === "custom" && !customLimit) {
    newErrors.customLimit = "Custom guest limit is required";
  }
  if (!eventAddress.trim()) newErrors.eventAddress = "Event Address is required";

  console.log("Validation Errors:", newErrors);

  if (Object.keys(newErrors).length > 0) {
    // ✅ Format errors into a single string for alert
    const errorMessages = Object.values(newErrors).join("\n");
    alert("Please fix the following errors:\n\n" + errorMessages);
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};



 //alert(`you Title: ${eventTitle} 
   //   Desc: ${eventDesc} 
   ////   Date: ${eventDate} 
   //   Time: ${eventTime} 
   //   RSVP: ${eventRSVPDate} 
   //   Banner: ${eventBannerimg} 
   //   Guest Limit: ${guestLimit} ${customLimit}
   //   Event Address: ${eventAddress}`)

const sendtoeventapi = async (e) => {
  e.preventDefault();

  if (!eventBannerimg) {
    alert("Please select an image");
    return;
  }

  const convertToAMPM = (timeString) => {
  const [hours, minutes] = timeString.split(":");
  const date = new Date();
  date.setHours(hours, minutes);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};
const formattedTime = convertToAMPM(eventTime);

  const formData = new FormData();
  formData.append('title', eventTitle);
  formData.append('description', eventDesc);
  formData.append('date', eventDate);
  formData.append('time', formattedTime);
  formData.append('rsvpDeadline', eventRSVPDate);
  formData.append('bannerImage', eventBannerimg); // ✅ File here
  formData.append('guestLimit', guestLimit === 'custom' ? customLimit : guestLimit);
  formData.append('address', eventAddress);
  formData.append('createdByEmail', user.email);
  formData.append('createdBy', user._id);

 // ✅ Add Google Map URL here
  const googleMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(eventAddress)}`;
  formData.append('googleMapUrl', googleMapUrl);

  try {
    const res = await fetch('http://localhost:3001/api/events/create', {
      method: 'POST',
      body: formData // ✅ No headers for JSON, browser sets automatically
    });

    const data = await res.json();
    if (res.ok) {
      alert(`Event created successfully: ${data.event.title}`);
      navigate('/eventcard');
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error("Error:", err);
    alert('Something went wrong');
  }
};


const [previewImage, setPreviewImage] = useState(null);

const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    setEventBannerImage(file);
    setPreviewImage(URL.createObjectURL(file)); // ✅ Preview image
  }
};



  

  return (
    <div className='p-2'>
      <div className="container mt-4 p-3 mb-4 rounded" style={{ backgroundColor: '#FFD60A' }}>
      <h1>Create Event</h1>
      {user ? (
        <p>Welcome, {user.name} </p>
       //   <p>Welcome, {user.name} ({user.email})</p> 
      ) : (
        <p>Please sign in to create an event.</p>
      )}
    </div>
    <div>
      <form  >
        <div class="form-group mb-4 ">
          {/*event object is e */}
        <label for="exampleFormControlInput1 text-bold " className="fw-bold">Event Title</label>
        <input class={`form-control ${errors.eventTitle ? 'is-invalid' : ' '}`} 
        value={eventTitle}
        onChange={(e) => setEventTitle(e.target.value)}  
        type="text" 
        placeholder="Event Title"></input>
        {errors.eventTitle && <small className="text-danger">{errors.eventTitle}</small>}
        </div>
            <div class="form-group mb-4 ">
        <label for="exampleFormControlInput1 " className="fw-bold">Event Description</label>
         <textarea 
         class={`form-control ${errors.eventDesc ? 'is-invalid' : ' '}`} 
         value={eventDesc} 
         onChange={(e) => setEventDesc(e.target.value)} 
         id="exampleFormControlTextarea1" 
         placeholder='Event Address' 
         rows="3"></textarea>
          {errors.eventDesc && <small className="text-danger">{errors.eventDesc}</small>}
        </div>
        <div class="form-group mb-4 ">
    <label for="exampleFormControlFile1" className="fw-bold">Event Date</label>
    <div>
      <input type="date" 
      class={`form-control-file ${errors.eventDate ? 'is-invalid' : ' '} `}
      id="exampleFormControlFile1" 
      value={eventDate} 
      onChange={(e) => setEventDate(e.target.value)}></input>
 {errors.eventDate && <small className="text-danger">{errors.eventDate}</small>} 
    </div>
  </div>
     <div class="form-group mb-4 ">
    <label for="exampleFormControlFile1" className="fw-bold">Event Time</label>
    <div>
    <input type="time" 
    class={`form-control-file ${errors.eventTime ? 'is-invalid' : '  '}`}
    value={eventTime} 
    onChange={(e) => setEventTime(e.target.value)} 
    id="exampleFormControlFile1"></input>
     {errors.eventTime && <small className="text-danger">{errors.eventTime}</small>} 
    </div>
  </div>
  <div class="form-group mb-4 ">
    <label for="exampleFormControlFile1" className="fw-bold">RSVP Deadline (date)</label><div>
    <input type="date" class={`form-control-file ${errors.eventRSVPDate ? 'is-invalid' : '  '}`} value={eventRSVPDate} onChange={(e) => setRSVPDate(e.target.value)} id="exampleFormControlFile1"></input>
       {errors.eventRSVPDate && <small className="text-danger">{errors.eventRSVPDate}</small>} 
    </div>
  </div>
        <div class="form-group mb-4 ">
    <label for="exampleFormControlFile1" className="fw-bold">Event Banner Image</label>
    <div>
    <input type="file" class={`form-control-file ${errors.eventBannerimg ? 'is-invalid' : '  '}`} 
     onChange={handleImageChange}
     id="exampleFormControlFile1"></input>

       {errors.eventBannerimg && <small className="text-danger">{errors.eventBannerimg}</small>} 
    
    </div>
  </div>
  {previewImage && (
  <div className="mt-3">
    <img src={previewImage} alt="Preview" style={{ width: "200px", height: "auto" }} />
  </div>
)}
<div className="form-group mb-4 ">
  <label htmlFor="guestLimit" className="fw-bold">Guest Limit</label>
  <select
    className={`form-control ${errors.guestLimit ? 'is-invalid' : ''}`} 
    id="guestLimit"
    value={guestLimit}
    onChange={(e) => setGuestLimit(e.target.value)}
  >
    <option value="">Select...</option>
    <option value="20">1-20</option>
    <option value="50">21-50</option>
    <option value="100">51-100</option>
    <option value="250">101-250</option>
    <option value="500">251-500</option>
    <option value="1000">501-1000</option>
    <option value="custom">Custom</option>
  </select>
  {errors.guestLimit && <small className="text-danger">{errors.guestLimit}</small>} 

  {guestLimit === "custom" && (
    <>
      <input
        type="number"
        className={`form-control mt-2 ${errors.customLimit ? 'is-invalid' : ''}`}   
        placeholder="Enter custom number"
        value={customLimit}
        onChange={(e) => setCustomLimit(e.target.value)}
      />
      {errors.customLimit && <small className="text-danger">{errors.customLimit}</small>}
    </>
  )}
</div>

  <div class="form-group mb-4 ">
    <label for="exampleFormControlFile1" className="fw-bold">Event Address</label>
    <textarea value={eventAddress} 
    onChange={(e) => setEventAddress(e.target.value)} 
    className={`form-control ${errors.eventAddress ? 'is-invalid' : ' '}`}  
    id="exampleFormControlTextarea1" 
    placeholder='Event Address' 
    rows="3"></textarea>
{errors.eventAddress && <small className="text-danger">{errors.eventAddress}</small>} 
  </div>
  <div class="form-group mb-4 ">
    <label for="exampleFormControlFile1" className="fw-bold">Google Map</label>
   {/* preivew - google map sir */}
   {eventAddress && (
        <iframe
          title="Google Map"
          width="100%"
          height="300"
          style={{ border: 0, borderRadius: "8px" }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps?q=${encodeURIComponent(eventAddress)}&output=embed`}
        ></iframe>
      )}
  </div>

       <button type="submit" class="btn btn-primary" onClick={sendtoeventapi}>Submit</button>

      </form>
     
    </div>
    </div>
  )
}

export default Createevent
