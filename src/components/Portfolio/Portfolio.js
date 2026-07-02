import React from "react";
import { PAGE_IMAGES } from "../../constants/images";

const projects = [
  {
    title: "FinStart Dashboard",
    tag: "MVP · Fintech",
    description: "A lean analytics dashboard helping a seed-stage startup track user onboarding metrics.",
    status: "Case study coming soon",
    image: PAGE_IMAGES.portfolio[0],
    alt: "Modern consulting workspace",
  },
  {
    title: "LocalBiz Portal",
    tag: "Web App · SMB",
    description: "Booking and client management web app for a growing local services business.",
    status: "Case study coming soon",
    image: PAGE_IMAGES.portfolio[1],
    alt: "Client consulting session for web app",
  },
  {
    title: "HealthTrack MVP",
    tag: "MVP · HealthTech",
    description: "Mobile-first wellness tracker prototype built for rapid user validation and investor demos.",
    status: "Case study coming soon",
    image: PAGE_IMAGES.portfolio[2],
    alt: "Strategy session for health tech MVP",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="landing-section" aria-labelledby="portfolio-heading">
      <div className="section-container">
        <p className="section-label">Portfolio</p>
        <h2 id="portfolio-heading" className="section-heading">
          Case studies &amp; projects
        </h2>
        <p className="section-subheading">
          Placeholder showcases — real client stories coming soon.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {projects.map((project, i) => (
            <article
              key={i}
              className="glass-card overflow-hidden animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="portfolio-image-wrap">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="portfolio-image"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                  {project.tag}
                </span>
                <h3 className="font-bold text-lg text-gray-900 mt-2 mb-2">{project.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{project.description}</p>
                <span className="inline-block text-xs text-gray-400 italic">{project.status}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
