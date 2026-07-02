import React from "react";
import { Link } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import { COMPANY } from "../../constants/company";
import { PAGE_IMAGES, CONSULTING_IMAGES } from "../../constants/images";
import officeImg from "../../images/office.svg";
import webImg from "../../images/web-programming.svg";

const values = [
  {
    title: "Corporate Philosophy",
    text: "We combine experience, expertise, and strong client relationships backed by modern technology to deliver results efficiently.",
    image: CONSULTING_IMAGES.collaboration,
    isPhoto: true,
  },
  {
    title: "Our Mission",
    text: "To provide high-quality information technology solutions with pioneering ideas that help startups and SMBs grow.",
    image: webImg,
    isPhoto: false,
  },
  {
    title: "Our Vision",
    text: "To be a trusted consulting partner for businesses building MVPs, web apps, and scalable digital products.",
    image: officeImg,
    isPhoto: false,
  },
];

const team = [
  {
    name: "Michael Botkin",
    role: "Founder & Lead Consultant",
    bio: "Founded GoldenFlash LLC in June 2026 to help startups and small businesses ship MVPs and modern web applications with clarity, speed, and trust.",
    initials: "MB",
    featured: true,
  },
  {
    name: "Oyebanjo Kehinde",
    role: "Solution Consultant",
    bio: "13+ years in network administration, business automation, IT security, and cloud services across finance, construction, and consulting.",
    initials: "OK",
  },
  {
    name: "Adeoye Kunle",
    role: "IT Security Consultant",
    bio: "Azure Cloud and Systems Engineer focused on cybersecurity, cloud computing, and agile software delivery lifecycle practices.",
    initials: "AK",
  },
  {
    name: "Damilare Tinubu",
    role: "Infrastructure Consultant",
    bio: "Specialist in systems administration, infrastructure, and cloud services — helping clients achieve more with lean, modern workplaces.",
    initials: "DT",
  },
];

const AboutPage = () => {
  return (
    <div>
      <PageHero
        label="About Us"
        title="Who We Are"
        subtitle={`${COMPANY.legalName} — professional IT consulting from Astoria, NY`}
        image={PAGE_IMAGES.aboutHero}
        imageAlt="GoldenFlash LLC consulting team"
      />

      <div className="page-content">
        <div className="section-container">
          <div className="glass-card p-6 lg:p-8 flex flex-col md:flex-row items-center gap-8 mb-12 animate-fade-up">
            <img
              src={PAGE_IMAGES.aboutCard}
              alt="GoldenFlash LLC consulting"
              className="w-full md:w-2/5 rounded-xl object-cover max-h-64"
              loading="lazy"
            />
            <div>
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2">
                {COMPANY.legalName}
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in {COMPANY.founded} by {COMPANY.founder}, we are a consulting firm
                dedicated to MVP development, web applications, and technology advisory for
                startups and small businesses.
              </p>
              <ul className="text-sm text-gray-500 space-y-1 mb-6">
                <li><strong className="text-gray-700">Address:</strong> {COMPANY.address.full}</li>
                <li><strong className="text-gray-700">Founder:</strong> {COMPANY.founder}</li>
                <li>
                  <strong className="text-gray-700">Email:</strong>{" "}
                  <a href={`mailto:${COMPANY.email}`} className="text-blue-600 hover:underline">
                    {COMPANY.email}
                  </a>
                </li>
              </ul>
              <Link to="/policies" className="btn-secondary inline-block text-sm">
                View consulting policies
              </Link>
            </div>
          </div>

          <p className="section-label">Our Values</p>
          <h2 className="section-heading mb-8">What drives us</h2>
          <div className="page-grid-3 mb-16">
            {values.map((item, i) => (
              <article key={i} className="glass-card info-card p-6 animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                {item.isPhoto ? (
                  <img src={item.image} alt={item.title} className="info-card-image" loading="lazy" />
                ) : (
                  <img src={item.image} alt="" className="h-16 w-16 mx-auto object-contain" />
                )}
                <h3 className="font-bold text-lg text-gray-900 text-center">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed text-center">{item.text}</p>
              </article>
            ))}
          </div>

          <p className="section-label">Leadership</p>
          <h2 className="section-heading mb-8">Management Team</h2>
          <div className="page-grid-2">
            {team.map((member, i) => (
              <article
                key={i}
                className={`glass-card p-6 lg:p-8 animate-fade-up ${member.featured ? "md:col-span-2" : ""}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="team-avatar-placeholder">{member.initials}</div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{member.name}</h3>
                    <p className="text-blue-600 text-sm font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="glass-card p-8 mt-12 text-center">
            <h3 className="font-bold text-xl text-gray-900 mb-3">Ready to work with us?</h3>
            <p className="text-gray-600 text-sm mb-6 max-w-lg mx-auto">
              Let&apos;s discuss your MVP, web app, or consulting needs. We respond within 24 hours.
            </p>
            <Link to="/contact" className="btn-primary">Get in touch</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
