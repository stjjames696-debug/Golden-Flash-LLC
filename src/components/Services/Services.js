import React from "react";

const Services = ({ id, text, svg, service, delay = 0 }) => {
  return (
    <div
      className="glass-card p-8 w-full sm:w-5/6 lg:w-2/5 animate-fade-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <img className="service-icon" alt="" src={svg} />
      <h3 className="font-bold text-lg text-gray-900 text-center mt-4 mb-2">{service}</h3>
      <p className="text-sm text-gray-600 leading-relaxed text-center">{text}</p>
    </div>
  );
};

export default Services;
