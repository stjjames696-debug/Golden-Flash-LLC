import React from "react";
import PageHero from "../../components/PageHero/PageHero";
import Form from "./Form";
import { COMPANY } from "../../constants/company";
import { PAGE_IMAGES } from "../../constants/images";

const Contactpage = () => {
  return (
    <div>
      <PageHero
        label="Contact"
        title="Reach Out"
        subtitle="We love questions and feedback — we're always happy to help"
        image={PAGE_IMAGES.contactHero}
        imageAlt="Contact GoldenFlash LLC"
      />

      <div className="page-content">
        <div className="section-container">
          <div className="contact-layout">
            <aside className="space-y-6">
              <div className="glass-card overflow-hidden">
                <img
                  src={PAGE_IMAGES.contactSidebar}
                  alt="GoldenFlash LLC team"
                  className="contact-side-image"
                  loading="lazy"
                />
              </div>

              <div className="glass-card p-6 lg:p-8">
                <h2 className="font-bold text-lg text-gray-900 mb-4">{COMPANY.legalName}</h2>
                <ul className="text-sm text-gray-600 space-y-3">
                  <li>
                    <span className="font-semibold text-gray-800 block mb-1">Address</span>
                    {COMPANY.address.line1}<br />
                    {COMPANY.address.city}, {COMPANY.address.state} {COMPANY.address.zip}
                  </li>
                  <li>
                    <span className="font-semibold text-gray-800 block mb-1">Founded</span>
                    {COMPANY.founded}
                  </li>
                  <li>
                    <span className="font-semibold text-gray-800 block mb-1">Founder</span>
                    {COMPANY.founder}
                  </li>
                  <li>
                    <span className="font-semibold text-gray-800 block mb-1">Email</span>
                    <a href={`mailto:${COMPANY.email}`} className="text-blue-600 hover:underline">
                      {COMPANY.email}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="glass-card p-6 text-sm text-gray-600">
                <p className="font-bold text-gray-900 mb-2">Office hours</p>
                <p>Monday – Friday: 9:00 AM – 6:00 PM EST</p>
                <p className="mt-2 text-xs text-gray-400">We respond to all inquiries within 24 hours.</p>
              </div>
            </aside>

            <div>
              <Form />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactpage;
