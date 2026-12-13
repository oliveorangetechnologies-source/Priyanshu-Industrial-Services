import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import FinalCTA from '../../components/UI/FinalCTA';
import { ASSET_IMAGES, COMPANY } from '../../data/company';
import { CORE_SERVICE_PILLARS } from '../../data/services';

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      <SEOHead
        title="About Priyanshu Industrial Services | Fire Safety Partner in Bharuch Since 2012"
        description="Learn about Priyanshu Industrial Services—established in 2012 in Bharuch, Gujarat, providing industrial fire protection equipment, maintenance, AMC, training and safety manpower."
        path="/about"
        breadcrumbs={breadcrumbs}
      />

      {/* Page Header */}
      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-semibold text-[#F36B21]">
            Established {COMPANY.establishedYear} · Bharuch, Gujarat
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Dedicated Industrial Fire &amp; Safety Partner Across Gujarat.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {COMPANY.positioning} {COMPANY.tagline}
          </p>
        </div>
      </section>

      {/* Company History & Philosophy */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold text-[#F36B21]">Our History &amp; Approach</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C]">
                Serving Gujarat’s Industrial Ecosystem Since 2012
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#687385]">
                Founded in 2012 in Bharuch, Gujarat, Priyanshu Industrial Services was established
                to give industrial facilities a dependable, technically grounded partner for fire
                safety equipment supply, system maintenance, emergency training and on-site safety
                manpower.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#687385]">
                Operating in direct proximity to major industrial zones—including Bharuch,
                Ankleshwar, Dahej, Panoli, Jhagadia and Saykha—we understand the operational pace,
                permit-to-work discipline and preventive maintenance expectations of modern chemical,
                pharmaceutical, manufacturing, oil &amp; gas and warehousing complexes.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#687385]">
                Our business philosophy is straightforward: focus on practical engineering
                reliability, clear service scoping, documented execution and long-term B2B
                relationships rather than short-term transactions.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] overflow-hidden rounded-sm border border-[#E2E7EE] bg-[#101C2C]">
                <SafeImage
                  src={ASSET_IMAGES.systemMaintenance}
                  alt="Industrial fire safety technicians inspecting fire water deluge and hydrant system piping"
                  fallbackLabel="Priyanshu Industrial Services"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-[#687385]">
                Representative operational photograph — editable slot for verified company team &amp;
                facility photographs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#E2E7EE] bg-[#F4F6F8] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-sm border border-[#E2E7EE] bg-white p-8">
              <p className="text-xs font-semibold text-[#F36B21]">Our Mission</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#101C2C]">
                Dependable Protection for Every Industrial Site
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#252B33]">{COMPANY.mission}</p>
            </div>

            <div className="rounded-sm border border-[#E2E7EE] bg-white p-8">
              <p className="text-xs font-semibold text-[#F36B21]">Our Vision</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#101C2C]">
                Trusted Partner Across Gujarat’s Industries
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#252B33]">{COMPANY.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F36B21]">Core Values</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C]">
              Principles Guiding Every Industrial Engagement
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY.coreValues.map((val, idx) => (
              <div key={val.title} className="rounded-sm border border-[#E2E7EE] bg-white p-6">
                <span className="font-mono text-xs font-semibold text-[#F36B21] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#101C2C]">{val.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#687385]">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Overview */}
      <section className="border-t border-[#E2E7EE] bg-[#F4F6F8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F36B21]">Service Capabilities</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C]">
                Four Integrated Divisions Supporting Plant Safety
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] hover:text-[#F36B21]"
            >
              <span>Explore Detailed Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.route}
                className="rounded-sm border border-[#E2E7EE] bg-white p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#F36B21] tabular-nums">
                  {pillar.number}.
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#101C2C]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#687385]">
                  {pillar.shortDescription}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#E2E7EE] pt-4 text-sm text-[#252B33]">
                  {pillar.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Link
                    to={pillar.route}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C] hover:text-[#F36B21]"
                  >
                    <span>Explore {pillar.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Corporate Registration & Office Details */}
          <div className="mt-10 rounded-sm border border-[#E2E7EE] bg-white p-6">
            <h3 className="font-display text-base font-bold text-[#101C2C]">
              Corporate Registration &amp; Bharuch Office Details
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 text-sm text-[#252B33] md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#687385]">Office Address</p>
                <p className="mt-1 leading-relaxed">{COMPANY.headquarters.officeAddress}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#687385]">Registered Address</p>
                <p className="mt-1 leading-relaxed">{COMPANY.headquarters.registeredAddress}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#687385]">Mobile Contact</p>
                <p className="mt-1 font-medium tabular-nums">{COMPANY.contact.allPhonesDisplay}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#687385]">PAN &amp; State Code</p>
                <p className="mt-1 font-mono text-xs text-[#101C2C]">
                  PAN: {COMPANY.contact.panNumber} · {COMPANY.headquarters.stateCode}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
