import React from "react";
import { Link } from "react-router-dom";
import heroBg from "../../images/consulting-collaboration.jpg";
import { COMPANY } from "../../constants/company";

const arr = [
  { text: "Request a quote", href: "/contact" },
  { text: "Contact us", href: "/contact" },
];

const Header = () => {
  return (
    <section
      id="hero"
      className="hero-section"
      aria-labelledby="hero-heading"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay" />
      <div className="section-container relative z-10 flex flex-col justify-center min-h-screen py-12 px-4">
        <div className="glass-card p-8 lg:p-12 max-w-3xl animate-fade-up">
          <p className="section-label text-left mb-4">{COMPANY.legalName}</p>
          <h1
            id="hero-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4"
          >
            Professional IT consulting for{" "}
            <span className="text-blue-500">startups &amp; SMBs</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-8 max-w-xl">
            {COMPANY.legalName} helps businesses launch MVPs and modern web apps — founded{" "}
            {COMPANY.founded} by {COMPANY.founder}. Based in Astoria, NY.
          </p>
          <div className="flex flex-wrap gap-4">
            {arr.map((a, i) => (
              <Link
                key={i}
                to={a.href}
                className={i === 0 ? "btn-primary" : "btn-secondary"}
              >
                {a.text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
