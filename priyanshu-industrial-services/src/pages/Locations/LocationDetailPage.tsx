import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import FaqAccordion from '../../components/UI/FaqAccordion';
import EnquiryForm from '../../components/ContactForm/EnquiryForm';
import { getLocationBySlug, LOCATION_HUBS } from '../../data/locations';
import { buildFaqSchema, buildServiceSchema, getCanonicalBaseUrl } from '../../utils/seo';

interface LocationDetailPageProps {
  slug: string;
}

export default function LocationDetailPage({ slug }: LocationDetailPageProps) {
  const hub = getLocationBySlug(slug);
  if (!hub) {
    return <Navigate to="/industries" replace />;
  }

  const baseUrl = getCanonicalBaseUrl();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Gujarat Coverage', path: '/industries' },
    { name: hub.cityName, path: hub.route },
  ];

  const otherHubs = LOCATION_HUBS.filter((h) => h.slug !== hub.slug);

  const schemas = [
    buildServiceSchema(baseUrl, {
      name: hub.h1,
      description: hub.metaDescription,
      path: hub.route,
      serviceType: `Industrial Fire Safety Services in ${hub.cityName}`,
    }),
    buildFaqSchema(hub.faqs),
  ];

  return (
    <>
      <SEOHead
        title={hub.seoTitle}
        description={hub.metaDescription}
        path={hub.route}
        ogImage={hub.image}
        breadcrumbs={breadcrumbs}
        schema={schemas}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Breadcrumbs items={breadcrumbs} dark />
              <p className="text-xs font-semibold text-[#F36B21]">
                {hub.zoneTitle} · Gujarat Industrial Coverage
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {hub.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300">{hub.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <MapPin className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
                <span>Nearby Zones Served:</span>
                <span>{hub.nearbyZones.join(' · ')}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-white/15 bg-[#0D1726]">
                <SafeImage
                  src={hub.image}
                  alt={hub.imageAlt}
                  priority
                  fallbackLabel={hub.cityName}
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
                Industrial Fire Safety Support in {hub.cityName}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#687385]">
                {hub.localContext.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-10 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-6">
                <h2 className="font-display text-lg font-bold text-[#101C2C]">
                  Key Industrial Sectors Served Around {hub.cityName}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#252B33]">
                  {hub.industrialProfile.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  Core Services Available in {hub.cityName}
                </h2>
                <div className="mt-5 space-y-4">
                  {hub.priorityServices.map((srv) => (
                    <div
                      key={srv.title}
                      className="rounded-sm border border-[#E2E7EE] bg-white p-6"
                    >
                      <h3 className="font-display text-lg font-bold text-[#101C2C]">{srv.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#687385]">{srv.detail}</p>
                      <Link
                        to={srv.route}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C] hover:text-[#F36B21]"
                      >
                        <span>Explore Service Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="mb-4 font-display text-2xl font-bold text-[#101C2C]">
                  Frequently Asked Questions — {hub.cityName}
                </h2>
                <FaqAccordion items={hub.faqs} />
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <EnquiryForm
                  defaultLocation={hub.cityName}
                  heading={`Request a Site Visit in ${hub.cityName}`}
                  subheading={`Share your ${hub.cityName} plant requirements for equipment supply, extinguisher refilling, AMC maintenance, training or manpower.`}
                  sourcePage={hub.route}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E7EE] bg-[#F4F6F8] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-[#101C2C]">
            Other Gujarat Regional Service Hubs
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherHubs.map((item) => (
              <Link
                key={item.slug}
                to={item.route}
                className="flex items-center justify-between rounded-sm border border-[#E2E7EE] bg-white px-5 py-4 text-sm font-semibold text-[#101C2C] transition-colors hover:border-[#101C2C]/40 hover:text-[#F36B21]"
              >
                <span>{item.cityName} — {item.zoneTitle}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
              </Link>
            ))}
            <Link
              to="/industries"
              className="flex items-center justify-between rounded-sm border border-[#E2E7EE] bg-white px-5 py-4 text-sm font-semibold text-[#101C2C] transition-colors hover:border-[#101C2C]/40 hover:text-[#F36B21]"
            >
              <span>All 10 Gujarat Industrial Corridors</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
