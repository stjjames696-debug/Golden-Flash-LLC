import React from "react";

const Sponsors = [
  "Startups",
  "SMBs",
  "Founders",
  "Agencies",
];

const SponsorsList = () => {
  return (
    <section className="py-6 border-y border-blue-100/60" aria-label="Trusted by">
      <div className="section-container">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
          Trusted by
        </p>
        <div className="flex flex-wrap justify-center gap-4 lg:gap-10">
          {Sponsors.map((sponsor, i) => (
            <div
              className="glass-card px-6 py-3 text-gray-500 text-sm lg:text-base font-bold"
              key={i}
            >
              {sponsor}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SponsorsList;
