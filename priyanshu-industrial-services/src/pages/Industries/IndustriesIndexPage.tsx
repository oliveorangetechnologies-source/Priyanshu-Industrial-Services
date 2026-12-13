import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import IndustryCard from '../../components/IndustryCard/IndustryCard';
import FinalCTA from '../../components/UI/FinalCTA';
import { COMPANY } from '../../data/company';
import { INDUSTRIES_DATA } from '../../data/industries';

export default function IndustriesIndexPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
  ];

  return (
    <>
      <SEOHead
        title="Industries We Serve Across Gujarat | Priyanshu Industrial Services"
        description="Industrial fire safety equipment, maintenance, AMC, training and safety manpower for Chemical, Pharmaceutical, Manufacturing, Oil & Gas and Warehousing industries across Gujarat."
        path="/industries"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-semibold text-[#F36B21]">Sector Expertise · Gujarat</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Industrial Fire Safety Across Key Manufacturing &amp; Process Sectors
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Every industrial sector carries distinct fuel loads, process hazards and operational
            constraints. Explore how Priyanshu Industrial Services supports plant safety across
            Gujarat’s major industrial estates.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((ind) => (
              <IndustryCard
                key={ind.slug}
                title={ind.name}
                summary={ind.summary}
                route={ind.route}
                image={ind.image}
                imageAlt={ind.imageAlt}
                corridorSummary={ind.gujaratCorridors.slice(0, 3).join(' · ')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gujarat Industrial Corridors Local SEO Coverage */}
      <section className="border-t border-[#E2E7EE] bg-[#F4F6F8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F36B21]">Regional Industrial Reach</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C]">
              Service Coverage Across Gujarat’s Key Industrial Zones
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#687385]">
              Headquartered in Bharuch, our field teams coordinate fire safety equipment supply,
              extinguisher refilling, system maintenance, AMC visits, mock drills and safety
              manpower across Gujarat.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPANY.industrialCorridors.map((zone) => {
              const hubRoute =
                zone.name === 'Bharuch'
                  ? '/locations/bharuch'
                  : zone.name === 'Ankleshwar'
                    ? '/locations/ankleshwar'
                    : zone.name === 'Dahej'
                      ? '/locations/dahej'
                      : null;

              return (
                <div
                  key={zone.name}
                  className="flex flex-col justify-between rounded-sm border border-[#E2E7EE] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold text-[#101C2C]">{zone.name}</h3>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#687385]">{zone.type}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#252B33]">{zone.focus}</p>
                  </div>
                  {hubRoute && (
                    <Link
                      to={hubRoute}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C] hover:text-[#F36B21]"
                    >
                      <span>View {zone.name} Service Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 rounded-sm bg-[#101C2C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#18273C]"
            >
              <span>Request a Site Assessment at Your Industrial Location</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
