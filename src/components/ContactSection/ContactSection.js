import React from "react";
import { Link } from "react-router-dom";
import { COMPANY } from "../../constants/company";

const ContactSection = () => {
  return (
    <section id="contact" className="landing-section landing-section-alt" aria-labelledby="contact-heading">
      <div className="section-container">
        <div className="glass-card p-8 lg:p-12 text-center max-w-3xl mx-auto animate-fade-up">
          <p className="section-label">Get in Touch</p>
          <h2 id="contact-heading" className="section-heading mb-4">
            Ready to start your consulting engagement?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Tell us about your idea. We&apos;ll respond within 24 hours with a clear next step —
            no pressure, no jargon.
          </p>
          <p className="text-xs text-gray-400 mb-8">
            {COMPANY.address.full} · Founded {COMPANY.founded}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Start a conversation
            </Link>
            <a href={`mailto:${COMPANY.email}`} className="btn-secondary">
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
