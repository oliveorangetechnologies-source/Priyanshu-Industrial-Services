import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, Check, Plus } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import FaqAccordion from '../../components/UI/FaqAccordion';
import EnquiryForm from '../../components/ContactForm/EnquiryForm';
import { getServiceBySlug, SERVICES_DATA } from '../../data/services';
import { buildFaqSchema, buildServiceSchema, getCanonicalBaseUrl } from '../../utils/seo';

interface ServiceDetailPageProps {
  slug: string;
}

export default function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const service = getServiceBySlug(slug);
  const [selectedScope, setSelectedScope] = useState<string[]>([]);

  useEffect(() => {
    setSelectedScope([]);
  }, [slug]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const toggleScopeItem = (item: string) => {
    setSelectedScope((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const baseUrl = getCanonicalBaseUrl();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.shortTitle, path: service.route },
  ];

  const relatedServices = SERVICES_DATA.filter((s) => service.relatedSlugs.includes(s.slug));

  const schemas = [
    buildServiceSchema(baseUrl, {
      name: service.h1,
      description: service.metaDescription,
      path: service.route,
      serviceType: service.categoryLabel,
    }),
    buildFaqSchema(service.faqs),
  ];

  return (
    <>
      <SEOHead
        title={service.seoTitle}
        description={service.metaDescription}
        path={service.route}
        ogImage={service.image}
        breadcrumbs={breadcrumbs}
        schema={schemas}
      />

      {/* Service Hero */}
      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Breadcrumbs items={breadcrumbs} dark />
              <p className="text-xs font-semibold text-[#F36B21]">
                {service.categoryLabel} · Bharuch &amp; Across Gujarat
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {service.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300">{service.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#service-enquiry-form"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#F36B21] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D95A16]"
                >
                  <span>Request a Quote for This Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                >
                  <span>Speak With Our Team</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-white/15 bg-[#0D1726]">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  priority
                  fallbackLabel={service.shortTitle}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Overview & Offerings */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#101C2C] sm:text-3xl">
                Technical Scope &amp; Service Capabilities
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#687385]">
                {service.detailedOverview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E7EE] pb-3">
                <p className="text-xs font-medium text-[#687385]">
                  Select items below to automatically add them to your quotation request.
                </p>
                {selectedScope.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedScope([])}
                    className="text-xs font-semibold text-[#F36B21] hover:underline"
                  >
                    Clear selected ({selectedScope.length})
                  </button>
                )}
              </div>

              <div className="mt-6 space-y-6">
                {service.offerings.map((group) => (
                  <div
                    key={group.groupTitle}
                    className="rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-[#101C2C]">
                      {group.groupTitle}
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm text-[#252B33]">
                      {group.items.map((item) => {
                        const isSelected = selectedScope.includes(item);
                        return (
                          <li key={item}>
                            <button
                              type="button"
                              onClick={() => toggleScopeItem(item)}
                              aria-pressed={isSelected}
                              className={`flex w-full items-start justify-between gap-3 rounded-sm border px-3.5 py-2.5 text-left transition-colors ${
                                isSelected
                                  ? 'border-[#101C2C] bg-white text-[#101C2C]'
                                  : 'border-transparent bg-white/70 hover:border-[#CFD7E2] hover:bg-white'
                              }`}
                            >
                              <span className="leading-snug">{item}</span>
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                                  isSelected
                                    ? 'border-[#F36B21] bg-[#F36B21] text-white'
                                    : 'border-[#CFD7E2] bg-white text-[#687385]'
                                }`}
                                aria-hidden="true"
                              >
                                {isSelected ? (
                                  <Check className="h-3.5 w-3.5" />
                                ) : (
                                  <Plus className="h-3.5 w-3.5" />
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Industrial Applications */}
              <div className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  Industrial Applications
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#252B33]">
                  {service.industrialApplications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#101C2C]"
                        aria-hidden="true"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Benefits */}
              <div className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">Key Benefits</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.benefits.map((benefit, idx) => (
                    <div
                      key={benefit}
                      className="rounded-sm border border-[#E2E7EE] bg-white p-5"
                    >
                      <span className="font-mono text-xs font-semibold text-[#F36B21] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-[#252B33]">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Workflow */}
              <div className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  Service Execution Workflow
                </h2>
                <ol className="mt-5 space-y-4">
                  {service.workflow.map((wf, idx) => (
                    <li
                      key={wf.step}
                      className="flex items-start gap-4 rounded-sm border border-[#E2E7EE] bg-white p-5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-[#101C2C] font-mono text-xs font-semibold text-white tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#101C2C]">
                          {wf.step}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#687385]">{wf.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* FAQs */}
              <div className="mt-12">
                <h2 className="mb-4 font-display text-2xl font-bold text-[#101C2C]">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={service.faqs} />
              </div>
            </div>

            {/* Right Sticky Column: Quotation Form */}
            <aside id="service-enquiry-form" className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <EnquiryForm
                  defaultService={service.shortTitle}
                  selectedScopeItems={selectedScope}
                  heading={`Enquire About ${service.shortTitle}`}
                  subheading="Provide your facility details and scope below to receive a structured industrial quotation."
                  sourcePage={service.route}
                />

                <div className="mt-6 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-6">
                  <h3 className="font-display text-sm font-bold text-[#101C2C]">
                    Industries Commonly Requesting This Service
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#252B33]">
                    <Link to="/industries/chemical" className="underline-offset-2 hover:text-[#F36B21] hover:underline">
                      Chemical &amp; Petrochemical
                    </Link>
                    <Link to="/industries/pharmaceutical" className="underline-offset-2 hover:text-[#F36B21] hover:underline">
                      Pharmaceutical
                    </Link>
                    <Link to="/industries/manufacturing" className="underline-offset-2 hover:text-[#F36B21] hover:underline">
                      Manufacturing
                    </Link>
                    <Link to="/industries/oil-gas" className="underline-offset-2 hover:text-[#F36B21] hover:underline">
                      Oil &amp; Gas
                    </Link>
                    <Link to="/industries/warehousing" className="underline-offset-2 hover:text-[#F36B21] hover:underline">
                      Warehousing
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-[#E2E7EE] bg-[#F4F6F8] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#101C2C]">Related Services</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.route}
                className="group rounded-sm border border-[#E2E7EE] bg-white p-6 transition-colors hover:border-[#101C2C]/40"
              >
                <p className="text-xs font-semibold text-[#F36B21]">{rel.categoryLabel}</p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#101C2C] group-hover:text-[#F36B21]">
                  {rel.shortTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#687385]">{rel.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#101C2C]">
                  Explore Service <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
