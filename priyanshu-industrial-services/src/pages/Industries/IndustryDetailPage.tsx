import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import FaqAccordion from '../../components/UI/FaqAccordion';
import EnquiryForm from '../../components/ContactForm/EnquiryForm';
import { getIndustryBySlug, INDUSTRIES_DATA } from '../../data/industries';
import { buildFaqSchema } from '../../utils/seo';

interface IndustryDetailPageProps {
  slug: string;
}

export default function IndustryDetailPage({ slug }: IndustryDetailPageProps) {
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
    { name: industry.shortName, path: industry.route },
  ];

  const otherIndustries = INDUSTRIES_DATA.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <SEOHead
        title={industry.seoTitle}
        description={industry.metaDescription}
        path={industry.route}
        ogImage={industry.image}
        breadcrumbs={breadcrumbs}
        schema={buildFaqSchema(industry.faqs)}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Breadcrumbs items={breadcrumbs} dark />
              <p className="text-xs font-semibold text-[#F36B21]">
                Industry Fire Safety Solutions · Gujarat
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {industry.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300">{industry.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <MapPin className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
                <span>Key Gujarat Corridors:</span>
                <span>{industry.gujaratCorridors.join(' · ')}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-white/15 bg-[#0D1726]">
                <SafeImage
                  src={industry.image}
                  alt={industry.imageAlt}
                  priority
                  fallbackLabel={industry.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#101C2C] sm:text-3xl">
                Fire Protection Priorities in {industry.name}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#687385]">
                {industry.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-10 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-6">
                <h2 className="font-display text-lg font-bold text-[#101C2C]">
                  Typical Facility Risk Zones
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#252B33]">
                  {industry.keyRiskAreas.map((risk) => (
                    <li key={risk} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]"
                        aria-hidden="true"
                      />
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  Recommended Services for {industry.shortName} Plants
                </h2>
                <div className="mt-5 space-y-4">
                  {industry.recommendedSolutions.map((sol) => (
                    <div
                      key={sol.title}
                      className="rounded-sm border border-[#E2E7EE] bg-white p-6"
                    >
                      <h3 className="font-display text-lg font-bold text-[#101C2C]">{sol.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#687385]">{sol.detail}</p>
                      <Link
                        to={sol.serviceRoute}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C] hover:text-[#F36B21]"
                      >
                        <span>Explore This Service</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="mb-4 font-display text-2xl font-bold text-[#101C2C]">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={industry.faqs} />
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <EnquiryForm
                  heading={`Consultation for ${industry.shortName} Sites`}
                  subheading="Share your facility location and fire protection scope to schedule a technical discussion or site walkthrough."
                  sourcePage={industry.route}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E7EE] bg-[#F4F6F8] py-14 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-[#101C2C]">Other Industries We Serve</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherIndustries.map((ind) => (
              <Link
                key={ind.slug}
                to={ind.route}
                className="flex items-center justify-between rounded-sm border border-[#E2E7EE] bg-white px-5 py-4 text-sm font-semibold text-[#101C2C] transition-colors hover:border-[#101C2C]/40 hover:text-[#F36B21]"
              >
                <span>{ind.shortName}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
