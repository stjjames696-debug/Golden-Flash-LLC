import React from "react";

const steps = [
  {
    step: "01",
    title: "Discovery",
    text: "We learn your vision, users, and goals — then define a focused MVP scope.",
  },
  {
    step: "02",
    title: "Design",
    text: "Wireframes and UI mockups shaped for clarity, trust, and mobile-first use.",
  },
  {
    step: "03",
    title: "Build MVP",
    text: "Lean development with modern tools — fast, testable, and ready for feedback.",
  },
  {
    step: "04",
    title: "Launch & Iterate",
    text: "Go live, gather real data, and refine based on what your users actually need.",
  },
];

const Process = () => {
  return (
    <section id="process" className="landing-section landing-section-alt" aria-labelledby="process-heading">
      <div className="section-container">
        <p className="section-label">Our Process</p>
        <h2 id="process-heading" className="section-heading">
          Simple 4-step MVP process
        </h2>
        <p className="section-subheading">
          From idea to launch — without the enterprise bloat.
        </p>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 list-none p-0 m-0">
          {steps.map((item, i) => (
            <li key={i} className="glass-card p-6 relative animate-fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
              <span className="text-blue-500 font-bold text-sm tracking-widest">{item.step}</span>
              <h3 className="font-bold text-lg text-gray-900 mt-2 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
              {i < steps.length - 1 && (
                <span className="hidden lg:block absolute top-1/2 -right-3 text-blue-300 text-xl" aria-hidden="true">→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
