import React from "react";
import { Link } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import { COMPANY, POLICY_SECTIONS } from "../../constants/company";
import { PAGE_IMAGES } from "../../constants/images";

const PoliciesPage = () => {
  return (
    <div>
      <PageHero
        label="Legal"
        title="Consulting Policies"
        subtitle="Professional standards, privacy, and engagement terms"
        image={PAGE_IMAGES.policiesHero}
        imageAlt="Policies"
      />

      <div className="page-content">
      <div className="section-container py-4">
        <p className="section-subheading mb-10">
          {COMPANY.legalName} operates as a professional IT consulting firm. These policies
          govern our client engagements, website use, and business practices.
        </p>

        <div className="flex flex-col lg:flex-row gap-10">
          <nav
            className="lg:w-1/4 glass-card p-6 h-fit lg:sticky lg:top-24"
            aria-label="Policy sections"
          >
            <p className="font-bold text-gray-900 mb-4">On this page</p>
            <ul className="space-y-2 text-sm">
              {POLICY_SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-blue-700 hover:text-blue-500 transition"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-gray-200 text-xs text-gray-500">
              <p className="font-semibold text-gray-700">{COMPANY.legalName}</p>
              <p className="mt-1">{COMPANY.address.full}</p>
              <p className="mt-1">Founder: {COMPANY.founder}</p>
            </div>
          </nav>

          <main className="lg:w-3/4 space-y-10">
            <section id="privacy" className="glass-card p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Privacy Policy</h2>
              <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                <p>
                  {COMPANY.legalName} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy.
                  This policy explains how we collect, use, and protect personal information when you
                  visit our website or engage our consulting services.
                </p>
                <p>
                  <strong>Information we collect:</strong> Name, email address, company name, project
                  details, and any information you submit through our contact form or during a
                  consulting engagement.
                </p>
                <p>
                  <strong>How we use it:</strong> To respond to inquiries, deliver consulting services,
                  send project updates, improve our offerings, and comply with legal obligations.
                </p>
                <p>
                  <strong>Data sharing:</strong> We do not sell personal data. Information is shared only
                  with team members involved in your project or when required by law.
                </p>
                <p>
                  <strong>Your rights:</strong> You may request access, correction, or deletion of your
                  personal data by contacting{" "}
                  <a href={`mailto:${COMPANY.email}`} className="text-blue-600 hover:underline">
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </div>
            </section>

            <section id="terms" className="glass-card p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Terms of Service</h2>
              <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                <p>
                  By accessing this website, you agree to these Terms of Service. If you do not agree,
                  please do not use our site or services.
                </p>
                <p>
                  <strong>Website use:</strong> Content on this site is for general information only.
                  We reserve the right to update, suspend, or modify the website at any time without
                  notice.
                </p>
                <p>
                  <strong>Intellectual property:</strong> All website content, branding, and materials
                  are owned by {COMPANY.legalName} unless otherwise stated. Unauthorized reproduction
                  is prohibited.
                </p>
                <p>
                  <strong>No warranty:</strong> The website is provided &quot;as is.&quot; We make no
                  guarantees regarding uninterrupted access or error-free operation.
                </p>
                <p>
                  <strong>Governing law:</strong> These terms are governed by the laws of the State of
                  New York, United States.
                </p>
              </div>
            </section>

            <section id="consulting" className="glass-card p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Consulting Engagement Policy</h2>
              <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                <p>
                  All consulting work is governed by a written Statement of Work (SOW) or service
                  agreement signed before project commencement.
                </p>
                <p>
                  <strong>Scope of services:</strong> MVP development, web application consulting,
                  UI/UX advisory, technical architecture, and related IT consulting services as
                  defined in each engagement.
                </p>
                <p>
                  <strong>Project kickoff:</strong> Engagements begin after mutual agreement on scope,
                  timeline, deliverables, and fees. Change requests outside the agreed scope may
                  require a revised SOW and additional fees.
                </p>
                <p>
                  <strong>Deliverables:</strong> All deliverables, formats, and acceptance criteria are
                  documented in the SOW. Client review periods are specified per milestone.
                </p>
                <p>
                  <strong>Communication:</strong> {COMPANY.legalName} assigns a primary point of
                  contact for each engagement. Clients agree to provide timely feedback and required
                  materials to keep projects on schedule.
                </p>
                <p>
                  <strong>Cancellation:</strong> Either party may terminate per the terms in the signed
                  agreement. Work completed up to the termination date is billable.
                </p>
              </div>
            </section>

            <section id="confidentiality" className="glass-card p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Confidentiality &amp; Data Protection
              </h2>
              <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                <p>
                  As a consulting firm, we treat client information with the highest level of care.
                </p>
                <p>
                  <strong>Client confidentiality:</strong> All non-public business information, technical
                  data, trade secrets, and project materials shared during an engagement are treated as
                  confidential unless otherwise agreed in writing.
                </p>
                <p>
                  <strong>NDA:</strong> We are happy to execute a mutual Non-Disclosure Agreement (NDA)
                  before discussing sensitive project details.
                </p>
                <p>
                  <strong>Security practices:</strong> We use industry-standard practices to protect
                  client data, including access controls, secure communication channels, and limited
                  data retention aligned with project needs.
                </p>
                <p>
                  <strong>Subcontractors:</strong> If subcontractors are used, they are bound by the same
                  confidentiality obligations and are disclosed to the client when applicable.
                </p>
              </div>
            </section>

            <section id="payment" className="glass-card p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment &amp; Billing Policy</h2>
              <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                <p>
                  <strong>Fees:</strong> Consulting fees are quoted based on project scope, complexity,
                  and timeline. All fees are documented in the SOW or proposal before work begins.
                </p>
                <p>
                  <strong>Invoicing:</strong> Invoices are issued per the payment schedule in the
                  agreement — typically milestone-based or monthly for retainer engagements.
                </p>
                <p>
                  <strong>Payment terms:</strong> Payment is due within the period stated on the
                  invoice (typically Net 15 or Net 30). Late payments may incur fees as specified in
                  the agreement.
                </p>
                <p>
                  <strong>Refunds:</strong> Fees for completed work are non-refundable. Prepaid
                  retainers for unstarted work may be refunded per the terms of the signed agreement.
                </p>
                <p>
                  <strong>Disputes:</strong> Billing disputes must be raised within 14 days of invoice
                  receipt. We will work in good faith to resolve any discrepancies promptly.
                </p>
              </div>
            </section>

            <section id="professional" className="glass-card p-6 lg:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Professional Standards</h2>
              <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                <p>
                  {COMPANY.legalName} is committed to ethical, transparent, and professional consulting
                  practices under the leadership of {COMPANY.founder}.
                </p>
                <p>
                  <strong>Integrity:</strong> We provide honest assessments, realistic timelines, and
                  clear recommendations — even when they differ from what a client initially expects.
                </p>
                <p>
                  <strong>Quality:</strong> We follow industry best practices in software development,
                  project management, and client communication.
                </p>
                <p>
                  <strong>Conflicts of interest:</strong> We disclose any potential conflicts before
                  accepting an engagement and decline work where a conflict cannot be reasonably
                  managed.
                </p>
                <p>
                  <strong>Limitation of liability:</strong> Our liability is limited to the fees paid
                  for the specific engagement giving rise to the claim, except where prohibited by law.
                  We are not liable for indirect, incidental, or consequential damages.
                </p>
                <p>
                  Questions about these policies?{" "}
                  <Link to="/contact" className="text-blue-600 hover:underline">
                    Contact us
                  </Link>{" "}
                  or email{" "}
                  <a href={`mailto:${COMPANY.email}`} className="text-blue-600 hover:underline">
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </div>
            </section>
          </main>
        </div>
      </div>
      </div>
    </div>
  );
};

export default PoliciesPage;
