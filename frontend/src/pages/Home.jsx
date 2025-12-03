import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page">
      {/* Hero section */}
      <section className="hero">
        <div className="hero-content">
          <p className="badge">AI for Women&apos;s Empowerment</p>
          <h1>
            Your companion for{" "}
            <span className="accent-text">safety, skills, and success.</span>
          </h1>
          <p className="hero-subtitle">
            SheriseAI combines smart safety alerts, personalised learning, and
            curated job opportunities into one intelligent platform built for
            women.
          </p>

          <div className="hero-actions">
            <Link to="/features" className="btn btn-primary">
              Explore Features
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Request Demo
            </Link>
          </div>

          <div className="hero-meta">
            <span>⚡ Real-time safety assistant</span>
            <span>📚 Skill roadmap &amp; courses</span>
            <span>💼 Job &amp; mentorship matching</span>
          </div>
        </div>

        <div className="hero-card">
          <h3>Live Safety Snapshot</h3>
          <p className="hero-card-text">
            &quot;Route to home looks safe. 2 alerts reported 3km away in the
            last hour.&quot;
          </p>
          <ul className="hero-list">
            <li>🛡 Smart threat detection</li>
            <li>📍 Location-aware check-ins</li>
            <li>👭 Emergency contact network</li>
          </ul>
        </div>
      </section>

      {/* Feature cards */}
      <section className="section">
        <h2>What you can do with SheriseAI</h2>
        <p className="section-subtitle">
          Everything you need to feel safer, grow faster, and earn better.
        </p>

        <div className="card-grid">
          <div className="card">
            <h3>AI Safety Guardian</h3>
            <p>
              Get contextual alerts, SOS workflows, and trusted-contact
              notifications while travelling or commuting.
            </p>
          </div>

          <div className="card">
            <h3>Skill Growth Journey</h3>
            <p>
              Personalised learning paths based on your background and target
              role, with progress tracking and recommendations.
            </p>
          </div>

          <div className="card">
            <h3>Career &amp; Jobs</h3>
            <p>
              Discover inclusive companies, remote opportunities, and curated
              roles that match your skills and aspirations.
            </p>
          </div>

          <div className="card">
            <h3>Community &amp; Mentors</h3>
            <p>
              Connect with mentors, peer groups, and support circles designed
              for women across different stages of life.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Home;
