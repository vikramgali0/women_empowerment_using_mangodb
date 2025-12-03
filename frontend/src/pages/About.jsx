import React from "react";

function About() {
  return (
    <section className="page section">
      <h1>About SheriseAI</h1>
      <p className="section-subtitle">
        SheriseAI is a unified AI platform focused on three pillars of women&apos;s
        empowerment: safety, skills, and sustainable careers.
      </p>

      <div className="two-column">
        <div>
          <h3>Why we built this</h3>
          <p>
            Women often have to use multiple disconnected apps for safety,
            learning, and job search. SheriseAI brings all of these journeys
            into one intelligent, context-aware assistant.
          </p>
          <p>
            From predicting unsafe zones to recommending the next skill you
            should learn, SheriseAI acts like a 24×7 digital ally.
          </p>
        </div>
        <div>
          <h3>What makes us different</h3>
          <ul className="bullet-list">
            <li>Holistic approach: safety + learning + jobs.</li>
            <li>Personalised AI recommendations instead of generic content.</li>
            <li>Focus on inclusivity, accessibility, and real impact.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
