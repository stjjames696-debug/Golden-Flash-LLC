import React from "react";
import { Link } from "react-router-dom";
import about from "../../images/consulting-strategy.jpg";
import { COMPANY } from "../../constants/company";

const AboutSection = () => {
  return (
    <section id="about" className="landing-section" aria-labelledby="about-heading">
      <div className="section-container">
        <p className="section-label">About Us</p>
        <h2 id="about-heading" className="section-heading mb-8">
          A consulting firm built for modern businesses
        </h2>
        <div className="glass-card p-6 lg:p-8 flex flex-wrap items-center gap-6">
          <img
            className="about-image lg:w-1/3"
            src={about}
            alt="GoldenFlash LLC consulting team"
            loading="lazy"
          />
          <div className="lg:flex-1">
            <p className="text-gray-600 leading-relaxed mb-4">
              {COMPANY.legalName} is a professional IT consulting company helping startups and
              small businesses launch MVPs, build web applications, and scale with confidence.
              Founded in {COMPANY.founded} by {COMPANY.founder}, we combine technical expertise
              with a transparent, client-first approach.
            </p>
            <ul className="text-sm text-gray-500 space-y-1 mb-6">
              <li>
                <strong className="text-gray-700">Address:</strong> {COMPANY.address.full}
              </li>
              <li>
                <strong className="text-gray-700">Founded:</strong> {COMPANY.founded}
              </li>
              <li>
                <strong className="text-gray-700">Founder:</strong> {COMPANY.founder}
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link to="/about">
                <span className="btn-primary inline-block">Read more about us</span>
              </Link>
              <Link to="/policies">
                <span className="btn-secondary inline-block">Our policies</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
