import React from "react";
import Services from "./Services";

const ServiceList = ({ data }) => {
  return (
    <section id="services" className="landing-section" aria-labelledby="services-heading">
      <div className="section-container">
        <p className="section-label">Services</p>
        <h2 id="services-heading" className="section-heading">
          MVP &amp; Web App focus
        </h2>
        <p className="section-subheading">
          Everything you need to go from idea to live product — without the enterprise overhead.
        </p>
        <div className="flex flex-wrap flex-row justify-center gap-4 mt-10">
          {data.map((services, i) => (
            <Services
              key={i}
              id={data[i].id}
              svg={data[i].svg}
              service={data[i].Service}
              text={data[i].text}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceList;
