import React from "react";
import { Link } from "react-router-dom";

function Features() {
  return (
    <section className="page">
      <h1>Features</h1>
      <p>Explore all SheriseAI features here.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </section>
  );
}

export default Features;
