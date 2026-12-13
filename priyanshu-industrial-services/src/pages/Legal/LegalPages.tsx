import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import { COMPANY } from '../../data/company';

export function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ];

  return (
    <>
      <SEOHead
        title="Privacy Policy | Priyanshu Industrial Services"
        description="Privacy Policy explaining how Priyanshu Industrial Services handles business contact and quotation enquiry data submitted through this website."
        path="/privacy-policy"
        breadcrumbs={breadcrumbs}
      />
      <section className="bg-[#101C2C] py-12 text-white">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Privacy Policy</h1>
        </div>
      </section>
      <section className="mx-auto max-w-[920px] px-4 py-12 text-sm leading-relaxed text-[#252B33] sm:px-6 lg:px-8 lg:py-16">
        <div className="space-y-6">
          <p>
            {COMPANY.legalName} respects the privacy of business representatives, procurement teams
            and EHS professionals contacting us through this website.
          </p>
          <div>
            <h2 className="font-display text-xl font-bold text-[#101C2C]">
              1. Information Collected Through Enquiry Forms
            </h2>
            <p className="mt-2 text-[#687385]">
              When you submit a quotation or consultation form, we collect your name, company name,
              designation, telephone number, work email address, industrial location, selected
              service category and project requirement description strictly to evaluate and respond
              to your business enquiry.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#101C2C]">
              2. How We Use Business Contact Data
            </h2>
            <p className="mt-2 text-[#687385]">
              Submitted details are used solely for preparing technical quotations, scheduling site
              assessments, coordinating fire safety services and communicating regarding your
              request. We do not sell or rent business contact records to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#101C2C]">
              3. Analytics &amp; Updates
            </h2>
            <p className="mt-2 text-[#687385]">
              Optional website analytics tools are activated only when configured by the site
              administrator. For data correction or deletion requests, contact {COMPANY.legalName}{' '}
              using our official contact details on the{' '}
              <Link to="/contact" className="font-semibold text-[#101C2C] underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms and Conditions', path: '/terms-and-conditions' },
  ];

  return (
    <>
      <SEOHead
        title="Terms and Conditions | Priyanshu Industrial Services"
        description="Terms and Conditions governing use of the Priyanshu Industrial Services website and industrial service enquiries."
        path="/terms-and-conditions"
        breadcrumbs={breadcrumbs}
      />
      <section className="bg-[#101C2C] py-12 text-white">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Terms and Conditions
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-[920px] px-4 py-12 text-sm leading-relaxed text-[#252B33] sm:px-6 lg:px-8 lg:py-16">
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#101C2C]">
              1. Informational Scope
            </h2>
            <p className="mt-2 text-[#687385]">
              Content published across this website—including Knowledge Centre articles and service
              descriptions—is provided for general industrial information and does not constitute a
              binding statutory audit, engineering certification or commercial contract.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#101C2C]">
              2. Quotations, Product Standards &amp; Contracts
            </h2>
            <p className="mt-2 text-[#687385]">
              All equipment supplies, ISI-marked fire safety items (subject to applicable product
              certification), maintenance assignments, Annual Maintenance Contracts (AMC), training
              sessions and manpower deployments are governed exclusively by formally issued written
              quotations, purchase orders and executed service agreements.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#101C2C]">3. Governing Jurisdiction</h2>
            <p className="mt-2 text-[#687385]">
              Any disputes arising from commercial engagements or website use shall be subject to
              applicable Indian law and the jurisdiction of courts in Bharuch, Gujarat, India.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="Page Not Found (404) | Priyanshu Industrial Services"
        description="The requested page could not be found on the Priyanshu Industrial Services website."
        path="/404"
        noIndex
      />
      <section className="bg-white py-24">
        <div className="mx-auto max-w-[680px] px-4 text-center sm:px-6">
          <p className="font-mono text-sm font-semibold text-[#F36B21] tabular-nums">Error 404</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#101C2C] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-[#687385]">
            The industrial safety page or guide you requested may have moved or does not exist. Use
            the links below to return to our core sections.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#101C2C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#18273C]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center rounded-sm border border-[#CFD7E2] px-5 py-3 text-sm font-semibold text-[#101C2C] hover:border-[#101C2C]"
            >
              Explore Services
            </Link>
            <Link
              to="/request-a-quote"
              className="inline-flex items-center rounded-sm bg-[#F36B21] px-5 py-3 text-sm font-semibold text-white hover:bg-[#D95A16]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
