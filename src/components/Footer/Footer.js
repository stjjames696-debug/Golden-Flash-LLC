import React from "react";
import Cta from "./Cta";
import { Link } from "react-router-dom";
import { navLinks } from "../Navbar/Navbar";
import { COMPANY } from "../../constants/company";

const policyLinks = [
  { text: "Consulting Policies", link: "/policies" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-blue-100/60 px-4 py-10 bg-white/50 backdrop-blur-sm">
      <div className="section-container">
        <Cta />
        <div className="flex flex-wrap justify-center lg:justify-between gap-8 py-10">
          <nav aria-label="Footer navigation">
            <p className="text-lg font-bold text-gray-900 mb-3">Sitemap</p>
            <ul>
              {navLinks.map((link, i) => (
                <li
                  key={i}
                  className="py-2 hover:text-blue-500 transition duration-200 text-blue-700"
                >
                  <Link to={link.link}>
                    <span className="antialiased text-sm">{link.text}</span>
                  </Link>
                </li>
              ))}
              {policyLinks.map((link, i) => (
                <li
                  key={`policy-${i}`}
                  className="py-2 hover:text-blue-500 transition duration-200 text-blue-700"
                >
                  <Link to={link.link}>
                    <span className="antialiased text-sm">{link.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm text-gray-600 max-w-xs">
            <p className="font-bold text-gray-900 mb-2">{COMPANY.legalName}</p>
            <p className="text-xs text-blue-600 font-medium mb-3">{COMPANY.tagline}</p>
            <address className="not-italic leading-relaxed">
              <p>{COMPANY.address.line1}</p>
              <p>
                {COMPANY.address.city}, {COMPANY.address.state} {COMPANY.address.zip}
              </p>
              <p className="mt-2">Founded {COMPANY.founded}</p>
              <p>Founder: {COMPANY.founder}</p>
              <p className="mt-2">
                <a href={COMPANY.url} className="text-blue-600 hover:underline">
                  {COMPANY.domain}
                </a>
              </p>
              <p className="mt-1">
                <a href={`mailto:${COMPANY.email}`} className="text-blue-600 hover:underline">
                  {COMPANY.email}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-gray-500">
        {year} &copy; {COMPANY.legalName}. All rights reserved.{" "}
        <Link to="/policies" className="text-blue-600 hover:underline">
          Policies
        </Link>
      </p>
    </footer>
  );
};

export default Footer;
