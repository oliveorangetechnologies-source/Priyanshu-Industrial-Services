import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY } from '../../data/company';
import { trackConversionEvent } from '../../utils/analytics';
import { WhatsAppIcon } from './WhatsAppFloatingButton';

interface FinalCTAProps {
  headline?: string;
  description?: string;
}

export default function FinalCTA({
  headline = "Let's Build a Safer Industrial Environment.",
  description = 'Looking for reliable industrial fire safety equipment, maintenance, training or manpower solutions? Connect with our team.',
}: FinalCTAProps) {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-[#101C2C] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-slate-400">
              Bharuch Headquarters · Serving Industrial Estates Across Gujarat
            </p>
            <h2
              id="final-cta-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {headline}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">{description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link
              to="/request-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#F36B21] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#D95A16] whitespace-nowrap shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('whatsapp_click', { location: 'final_cta' })}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#15803D] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 whitespace-nowrap shrink-0"
            >
              <span>Contact Our Team</span>
            </Link>
            <div className="flex w-full items-center gap-3 pt-1 text-xs font-medium text-slate-300 lg:justify-end">
              <a
                href={COMPANY.contact.phoneHref}
                onClick={() => trackConversionEvent('phone_click', { location: 'final_cta' })}
                className="inline-flex items-center gap-1.5 hover:text-white tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#F36B21]" aria-hidden="true" />
                <span>{COMPANY.contact.phoneDisplay}</span>
              </a>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <a
                href={COMPANY.contact.secondaryPhoneHref}
                onClick={() =>
                  trackConversionEvent('phone_click', { location: 'final_cta_secondary' })
                }
                className="hover:text-white tabular-nums"
              >
                {COMPANY.contact.secondaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
