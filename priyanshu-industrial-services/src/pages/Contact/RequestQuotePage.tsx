import { CheckCircle2, Phone } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import EnquiryForm from '../../components/ContactForm/EnquiryForm';
import { WhatsAppIcon } from '../../components/UI/WhatsAppFloatingButton';
import { COMPANY } from '../../data/company';
import { trackConversionEvent } from '../../utils/analytics';

export default function RequestQuotePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Request a Quote', path: '/request-a-quote' },
  ];

  return (
    <>
      <SEOHead
        title="Request a Fire Safety Quotation or AMC Proposal | Priyanshu Industrial Services"
        description="Request an industrial quotation for fire safety equipment supply, fire extinguisher refilling, hydrant and sprinkler maintenance, Fire Safety AMC, training or manpower across Gujarat."
        path="/request-a-quote"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-semibold text-[#F36B21]">Industrial B2B Quotations &amp; AMC</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Request a Technical Quotation or Site Assessment
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Share your plant location, fire safety equipment BOQ, system maintenance scope,
            training batch requirements or industrial manpower needs.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <EnquiryForm
                heading="Industrial Quotation & Consultation Form"
                subheading="Complete all fields below so our engineering and commercial team can prepare an accurate response."
                sourcePage="/request-a-quote"
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-sm border border-[#E2E7EE] bg-white p-6">
                <h2 className="font-display text-lg font-bold text-[#101C2C]">
                  What Helps Us Quote Faster
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#252B33]">
                  {[
                    'Facility type (Chemical, Pharma, Manufacturing, Oil & Gas or Warehouse)',
                    'Gujarat industrial estate or city (e.g., Ankleshwar GIDC, Dahej, Bharuch)',
                    'Approximate extinguisher count, hydrant/sprinkler coverage or suppression system types',
                    'Preferred schedule for site survey, AMC start or employee training batches',
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-[#E2E7EE] bg-[#101C2C] p-6 text-white">
                <h2 className="font-display text-base font-bold">Direct Industrial Coverage</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Headquartered in {COMPANY.headquarters.city}, {COMPANY.headquarters.state},
                  established in {COMPANY.establishedYear}. Serving plants across Bharuch,
                  Ankleshwar, Dahej, Jhagadia, Panoli, Saykha, Vadodara, Surat, Vapi and Ahmedabad.
                </p>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-[11px] font-semibold text-slate-400">Direct Mobile &amp; WhatsApp</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#F36B21]" aria-hidden="true" />
                    <a
                      href={COMPANY.contact.phoneHref}
                      onClick={() => trackConversionEvent('phone_click', { location: 'quote_sidebar' })}
                      className="font-semibold text-white transition-colors hover:text-[#F36B21] tabular-nums"
                    >
                      {COMPANY.contact.phoneDisplay}
                    </a>
                    <span className="text-slate-500" aria-hidden="true">/</span>
                    <a
                      href={COMPANY.contact.secondaryPhoneHref}
                      onClick={() =>
                        trackConversionEvent('phone_click', { location: 'quote_sidebar_secondary' })
                      }
                      className="text-slate-300 transition-colors hover:text-white tabular-nums"
                    >
                      {COMPANY.contact.secondaryPhoneDisplay}
                    </a>
                  </div>

                  <a
                    href={COMPANY.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('whatsapp_click', { location: 'quote_sidebar' })}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Send BOQ / Enquiry on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
