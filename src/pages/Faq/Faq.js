import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import { COMPANY } from "../../constants/company";
import { PAGE_IMAGES } from "../../constants/images";

const faqs = [
  {
    q: `What services does ${COMPANY.legalName} offer?`,
    a: "We provide MVP development, web application consulting, UI/UX design, technical architecture advisory, and ongoing IT consulting for startups and small businesses.",
  },
  {
    q: "How do I start a consulting engagement?",
    a: "Fill out our contact form or email us. We'll schedule a discovery call, define scope and timeline, and provide a proposal or Statement of Work before any work begins.",
  },
  {
    q: "How long does an MVP typically take?",
    a: "Most MVPs are delivered in 4–8 weeks depending on complexity. We focus on lean scope so you can launch fast and gather real user feedback.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. We're happy to execute a mutual Non-Disclosure Agreement before discussing sensitive business or technical details.",
  },
  {
    q: "What are your payment terms?",
    a: "Fees are outlined in each proposal. We typically use milestone-based invoicing or monthly retainers. See our Payment & Billing Policy for full details.",
  },
  {
    q: "Where is your office located?",
    a: `${COMPANY.address.full}. We work with clients locally in New York and remotely across the United States.`,
  },
  {
    q: "Who founded the company?",
    a: `${COMPANY.legalName} was founded in ${COMPANY.founded} by ${COMPANY.founder}, who leads our consulting engagements and client strategy.`,
  },
  {
    q: "Can you help after launch?",
    a: "Absolutely. We offer post-launch support, iterations, bug fixes, and scaling guidance as your product grows.",
  },
];

const FaqItem = ({ question, answer, isOpen, onToggle }) => (
  <div className="faq-item">
    <button
      type="button"
      className="faq-question"
      onClick={onToggle}
      aria-expanded={isOpen}
    >
      <span>{question}</span>
      <span className="text-blue-500 text-xl flex-shrink-0">{isOpen ? "−" : "+"}</span>
    </button>
    {isOpen && <div className="faq-answer">{answer}</div>}
  </div>
);

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      <PageHero
        label="FAQ"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about working with our consulting team"
        image={PAGE_IMAGES.faqHero}
        imageAlt="FAQ"
      />

      <div className="page-content">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            <aside className="lg:w-1/3">
              <div className="glass-card overflow-hidden mb-6">
                <img
                  src={PAGE_IMAGES.faqSidebar}
                  alt="Consulting support"
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <h2 className="font-bold text-gray-900 mb-2">Still have questions?</h2>
                  <p className="text-sm text-gray-600 mb-4">
                    Our team is here to help. Reach out and we&apos;ll get back to you within 24 hours.
                  </p>
                  <Link to="/contact" className="btn-primary text-sm inline-block w-full text-center">
                    Contact us
                  </Link>
                </div>
              </div>
              <div className="glass-card p-6 text-sm text-gray-600">
                <p className="font-bold text-gray-900 mb-2">Quick links</p>
                <ul className="space-y-2">
                  <li><Link to="/about" className="text-blue-600 hover:underline">About us</Link></li>
                  <li><Link to="/policies" className="text-blue-600 hover:underline">Consulting policies</Link></li>
                  <li><Link to="/testimonials" className="text-blue-600 hover:underline">Testimonials</Link></li>
                </ul>
              </div>
            </aside>

            <main className="lg:w-2/3 glass-card p-6 lg:p-8">
              {faqs.map((faq, i) => (
                <FaqItem
                  key={i}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              ))}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
