import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { INDUSTRY_NAV_LINKS, SERVICE_NAV_LINKS } from '../../data/navigation';
import { trackConversionEvent } from '../../utils/analytics';
import WhatsAppFloatingButton, { WhatsAppIcon } from '../UI/WhatsAppFloatingButton';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-white/10 bg-[#101C2C] pb-20 text-slate-300 md:pb-0">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Company Intro */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" fill="none" aria-hidden="true">
                  <rect width="36" height="36" rx="4" fill="#18273C" />
                  <path
                    d="M18 6L28 10.5V18.5C28 24.8 23.7 29.6 18 31.2C12.3 29.6 8 24.8 8 18.5V10.5L18 6Z"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <circle cx="18" cy="17.5" r="4.5" stroke="#F36B21" strokeWidth="1.8" />
                </svg>
                <span className="font-display text-base font-bold text-white">
                  {COMPANY.legalName}
                </span>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                Established in {COMPANY.establishedYear} in Bharuch, Gujarat, we support industrial
                facilities with fire safety equipment supply, system maintenance, Annual Maintenance
                Contracts (AMC), fire safety training and industrial manpower services across
                Gujarat.
              </p>

              <p className="mt-4 text-xs font-medium text-slate-400">{COMPANY.tagline}</p>

              <div className="mt-6 flex items-center gap-4 text-xs text-slate-400">
                <span>Social profiles:</span>
                <span>LinkedIn / GBP (confirm links pre-launch)</span>
              </div>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-sm font-semibold text-white">Services</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICE_NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries & Company */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-sm font-semibold text-white">Industries</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {INDUSTRY_NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <h2 className="mt-7 font-display text-sm font-semibold text-white">Company</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link to="/about" className="transition-colors hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="transition-colors hover:text-white">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/knowledge-centre" className="transition-colors hover:text-white">
                    Knowledge Centre
                  </Link>
                </li>
                <li>
                  <Link to="/request-a-quote" className="transition-colors hover:text-white">
                    Request a Quote
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact / NAP Details */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-sm font-semibold text-white">Contact &amp; Coverage</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
                  <div className="space-y-1.5 text-xs leading-relaxed text-slate-300">
                    <p>
                      <strong className="font-semibold text-white">Office:</strong>{' '}
                      {COMPANY.headquarters.officeAddress}
                    </p>
                    <p className="text-slate-400">
                      <strong className="font-semibold text-slate-300">Regd. Address:</strong>{' '}
                      {COMPANY.headquarters.registeredAddress}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <a
                      href={COMPANY.contact.phoneHref}
                      onClick={() => trackConversionEvent('phone_click', { location: 'footer' })}
                      className="font-medium text-white transition-colors hover:text-[#F36B21] tabular-nums"
                    >
                      {COMPANY.contact.phoneDisplay}
                    </a>
                    <span className="text-slate-500" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={COMPANY.contact.secondaryPhoneHref}
                      onClick={() => trackConversionEvent('phone_click', { location: 'footer_secondary' })}
                      className="transition-colors hover:text-white tabular-nums"
                    >
                      {COMPANY.contact.secondaryPhoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
                  <a
                    href={COMPANY.contact.emailHref}
                    onClick={() => trackConversionEvent('email_click', { location: 'footer' })}
                    className="transition-colors hover:text-white break-all"
                  >
                    {COMPANY.contact.emailDisplay}
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href={COMPANY.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('whatsapp_click', { location: 'footer' })}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#15803D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </li>
              </ul>

              <p className="mt-5 text-xs leading-relaxed text-slate-400">
                Service Coverage:{' '}
                <Link to="/locations/bharuch" className="text-slate-200 hover:text-white underline-offset-2 hover:underline">
                  Bharuch
                </Link>
                ,{' '}
                <Link to="/locations/ankleshwar" className="text-slate-200 hover:text-white underline-offset-2 hover:underline">
                  Ankleshwar
                </Link>
                ,{' '}
                <Link to="/locations/dahej" className="text-slate-200 hover:text-white underline-offset-2 hover:underline">
                  Dahej
                </Link>
                , Jhagadia, Panoli, Saykha, Vadodara, Surat, Vapi &amp; Ahmedabad.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              © {year} {COMPANY.legalName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
                Terms and Conditions
              </Link>
              <Link to="/contact" className="transition-colors hover:text-white">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop / Tablet Floating WhatsApp Button */}
      <WhatsAppFloatingButton />

      {/* Compact Sticky Mobile Contact CTA (height 48px -> stays well under 15% mobile sticky cap) */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid h-12 grid-cols-3 border-t border-[#E2E7EE] bg-white md:hidden">
        <a
          href={COMPANY.contact.phoneHref}
          onClick={() => trackConversionEvent('phone_click', { location: 'mobile_sticky_bar' })}
          className="inline-flex items-center justify-center gap-1.5 border-r border-[#E2E7EE] text-xs font-semibold text-[#101C2C]"
        >
          <Phone className="h-3.5 w-3.5 text-[#F36B21]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={COMPANY.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent('whatsapp_click', { location: 'mobile_sticky_bar' })}
          className="inline-flex items-center justify-center gap-1.5 border-r border-[#E2E7EE] bg-[#15803D] text-xs font-semibold text-white"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/request-a-quote"
          className="inline-flex items-center justify-center bg-[#F36B21] text-xs font-semibold text-white"
        >
          Request Quote
        </Link>
      </div>
    </>
  );
}
