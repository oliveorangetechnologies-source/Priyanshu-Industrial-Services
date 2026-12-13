import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import EnquiryForm from '../../components/ContactForm/EnquiryForm';
import { WhatsAppIcon } from '../../components/UI/WhatsAppFloatingButton';
import { COMPANY } from '../../data/company';
import { trackConversionEvent } from '../../utils/analytics';

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <SEOHead
        title="Contact Priyanshu Industrial Services | Bharuch, Gujarat"
        description="Contact Priyanshu Industrial Services at Shop 201, SLD Essenza, Tulshidham Shak Market, Bharuch, Gujarat. Call +91 98249 49266 or WhatsApp for industrial fire safety enquiries."
        path="/contact"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-semibold text-[#F36B21]">Connect With Our Team</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Contact Priyanshu Industrial Services
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Reach our Bharuch office to discuss industrial fire safety equipment, system
            maintenance, Annual Maintenance Contracts (AMC), practical training or manpower support
            across Gujarat.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Verified NAP & Location Section */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  Bharuch Office &amp; Contact Channels
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#687385]">
                  Direct telephone, WhatsApp and office contact details for plant EHS officers,
                  engineers and procurement teams across Gujarat.
                </p>
              </div>

              <div className="space-y-5 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F36B21]" aria-hidden="true" />
                  <div className="space-y-2.5">
                    <div>
                      <p className="text-xs font-semibold text-[#687385]">Office Address</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#101C2C]">
                        {COMPANY.legalName}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#252B33]">
                        {COMPANY.headquarters.officeAddress}
                      </p>
                    </div>
                    <div className="border-t border-[#E2E7EE] pt-2.5">
                      <p className="text-xs font-semibold text-[#687385]">Registered Address</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#252B33]">
                        {COMPANY.headquarters.registeredAddress}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#E2E7EE] pt-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F36B21]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#687385]">Mobile Numbers</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-[#101C2C]">
                      <a
                        href={COMPANY.contact.phoneHref}
                        onClick={() =>
                          trackConversionEvent('phone_click', { location: 'contact_page' })
                        }
                        className="hover:text-[#F36B21] tabular-nums"
                      >
                        {COMPANY.contact.phoneDisplay}
                      </a>
                      <span className="text-[#CFD7E2]" aria-hidden="true">
                        /
                      </span>
                      <a
                        href={COMPANY.contact.secondaryPhoneHref}
                        onClick={() =>
                          trackConversionEvent('phone_click', {
                            location: 'contact_page_secondary',
                          })
                        }
                        className="hover:text-[#F36B21] tabular-nums"
                      >
                        {COMPANY.contact.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#E2E7EE] pt-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F36B21]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#687385]">Email</p>
                    <a
                      href={COMPANY.contact.emailHref}
                      onClick={() =>
                        trackConversionEvent('email_click', { location: 'contact_page' })
                      }
                      className="mt-0.5 block text-sm font-semibold text-[#101C2C] hover:text-[#F36B21] break-all"
                    >
                      {COMPANY.contact.emailDisplay}
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#E2E7EE] pt-4">
                  <p className="text-xs font-semibold text-[#687385]">Instant WhatsApp Enquiry</p>
                  <a
                    href={COMPANY.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', { location: 'contact_page' })
                    }
                    className="mt-2 inline-flex items-center gap-2 rounded-sm bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Chat on WhatsApp ({COMPANY.contact.whatsappDisplay})</span>
                  </a>
                </div>
              </div>

              {/* Bharuch Office Map & Directions */}
              <div className="rounded-sm border border-[#E2E7EE] bg-white p-6">
                <h3 className="font-display text-base font-bold text-[#101C2C]">
                  Bharuch Office Location &amp; Service Dispatch
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#687385]">
                  {COMPANY.headquarters.officeAddress}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY.headquarters.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#101C2C] px-4 py-2 text-xs font-semibold text-[#101C2C] transition-colors hover:bg-[#101C2C] hover:text-white"
                  >
                    <span>Open Location in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-4 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-4">
                  <p className="text-xs font-semibold text-[#101C2C]">
                    PAN: {COMPANY.contact.panNumber} · State Code: {COMPANY.headquarters.stateCode}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#687385]">
                    Active Gujarat corridor reach: Bharuch · Ankleshwar · Dahej · Jhagadia · Panoli
                    · Saykha · Vadodara · Surat · Vapi · Ahmedabad.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                heading="Send an Industrial Enquiry"
                subheading="Tell us about your plant location and fire safety requirements. Every validated submission is logged by our server with a unique reference ID."
                sourcePage="/contact"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
