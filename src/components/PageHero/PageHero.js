import React from "react";

const PageHero = ({ label, title, subtitle, image, imageAlt }) => {
  return (
    <section
      className="page-hero"
      style={image ? { backgroundImage: `url(${image})` } : undefined}
      aria-labelledby="page-hero-title"
    >
      <div className="page-hero-overlay" />
      <div className="section-container relative z-10 py-16 lg:py-24 text-center">
        {label && <p className="section-label">{label}</p>}
        <h1 id="page-hero-title" className="section-heading text-white drop-shadow-sm">
          {title}
        </h1>
        {subtitle && (
          <p className="section-subheading text-blue-50 max-w-2xl mx-auto mt-4">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
