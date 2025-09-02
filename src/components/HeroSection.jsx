import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="py-5" style={{ backgroundColor: "#FFD60A" }}>
      <div className="container text-center">
        <h1 className="display-4 fw-bold text-dark">
          Welcome to Gathero 🎉
        </h1>
        <p className="lead text-dark">
          Create, share, and join events worldwide!
        </p>
        <div className="mt-4">
          <Link to="/signup" className="btn btn-dark btn-lg me-3">
            Get Started
          </Link>
          <Link to="/events" className="btn btn-outline-dark btn-lg">
            Browse Events
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
