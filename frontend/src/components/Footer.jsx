import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <h3 className="footer-title">SheriseAI</h3>
          <p className="footer-text">
            An AI-powered platform focused on women&apos;s safety, skills, and
            career empowerment.
          </p>
        </div>

        <div className="footer-columns">
          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/about">How it works</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li>
                <a href="mailto:support@sheriseai.com">Email support</a>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} SheriseAI. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
