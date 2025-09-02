import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <p className="mb-2">© {new Date().getFullYear()} Gathero. All rights reserved.</p>
     {/*   <div>
          <a href="#" className="text-white me-3">Home</a>
          <a href="#" className="text-white me-3">About</a>
          <a href="#" className="text-white me-3">Contact</a>
          <a href="#" className="text-white">Privacy Policy</a>
        </div>
        <div className="mt-3 hidden">
          <a href="#" className="text-white me-3"><i className="bi bi-facebook"></i></a>
          <a href="#" className="text-white me-3"><i className="bi bi-twitter"></i></a>
          <a href="#" className="text-white"><i className="bi bi-instagram"></i></a>
        </div>  */} 
      </div>
    </footer>
  );
};

export default Footer;
