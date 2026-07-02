import React from "react";

const trustSignals = [
  {
    title: "Startup-Focused",
    text: "We speak founder language — speed, validation, and lean budgets matter.",
    icon: "🚀",
  },
  {
    title: "Fast Turnaround",
    text: "MVPs delivered in weeks, not months. Ship early, learn faster.",
    icon: "⚡",
  },
  {
    title: "Transparent Process",
    text: "Clear milestones, honest timelines, and no surprise scope creep.",
    icon: "🤝",
  },
  {
    title: "Ongoing Support",
    text: "We stay with you post-launch for iterations, fixes, and growth.",
    icon: "🛡️",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="landing-section" aria-labelledby="why-us-heading">
      <div className="section-container">
        <p className="section-label">Why Us</p>
        <h2 id="why-us-heading" className="section-heading">
          Built for startups &amp; small businesses
        </h2>
        <p className="section-subheading">
          Trust signals that matter when you&apos;re betting on your next big idea.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {trustSignals.map((item, i) => (
            <div key={i} className="glass-card p-6 text-center animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="text-3xl mb-4 block" role="img" aria-hidden="true">{item.icon}</span>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
