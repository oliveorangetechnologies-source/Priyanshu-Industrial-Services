import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import HeroSection from '../../components/Hero/HeroSection';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import IndustryCard from '../../components/IndustryCard/IndustryCard';
import ProjectGallery from '../../components/ProjectGallery/ProjectGallery';
import FinalCTA from '../../components/UI/FinalCTA';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import { Reveal } from '../../components/UI/MotionPrimitives';
import { ASSET_IMAGES, COMPANY } from '../../data/company';
import { CORE_SERVICE_PILLARS } from '../../data/services';
import { INDUSTRIES_DATA } from '../../data/industries';
import { KNOWLEDGE_ARTICLES } from '../../data/articles';

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Established Industrial Experience',
    description:
      'Operating from Bharuch since 2012 with direct working familiarity across chemical, pharmaceutical, manufacturing and process industrial plants.',
  },
  {
    number: '02',
    title: 'Comprehensive Service Portfolio',
    description:
      'Four integrated B2B divisions—equipment supply, system maintenance, practical fire training and safety manpower—coordinated under one partner.',
  },
  {
    number: '03',
    title: 'Supply & Maintenance Continuity',
    description:
      'The same technical team that supplies extinguishers, hydrant hardware and foam systems supports refilling, hydraulic testing and ongoing upkeep.',
  },
  {
    number: '04',
    title: 'Structured AMC Capability',
    description:
      'Scheduled Annual Maintenance Contracts covering hydrants, sprinklers, deluge valves, water spray, foam flooding, CO2 and clean agent systems.',
  },
  {
    number: '05',
    title: 'Training & Manpower Solutions',
    description:
      'Practical firefighting demonstrations, plant mock drills, SCBA sessions and shift-ready firefighting, safety, maintenance and housekeeping teams.',
  },
  {
    number: '06',
    title: 'Gujarat-Wide Service Coverage',
    description:
      'Strategically headquartered in Bharuch to reach Ankleshwar, Dahej, Jhagadia, Panoli, Saykha, Vadodara, Surat, Vapi and Ahmedabad industrial estates.',
  },
];

export default function HomePage() {
  const featuredArticles = KNOWLEDGE_ARTICLES.slice(0, 3);

  return (
    <>
      <SEOHead
        title="Priyanshu Industrial Services | Industrial Fire Safety Solutions in Gujarat"
        description="Established in 2012 in Bharuch, Priyanshu Industrial Services provides industrial fire safety equipment supply, fire system maintenance, AMC, fire safety training and safety manpower across Gujarat."
        path="/"
      />

      {/* Section 2: Hero with 3D Industrial Fire Protection Assembly */}
      <HeroSection />

      {/* Section 3: Trust and Experience */}
      <section aria-labelledby="trust-heading" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#F36B21]">
                Established 2012 · Bharuch, Gujarat
              </p>
              <h2
                id="trust-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C] sm:text-4xl"
              >
                Industrial Safety Experience You Can Rely On.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#687385]">
                {COMPANY.positioning} Headquartered in Bharuch at the heart of Gujarat’s industrial
                corridor, Priyanshu Industrial Services supports plant safety managers, project
                engineers and procurement teams with dependable fire protection and workplace safety
                services.
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] hover:text-[#F36B21]"
                >
                  <span>About Priyanshu Industrial Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#E2E7EE] bg-[#E2E7EE] sm:grid-cols-2">
                {[
                  {
                    heading: 'Established in 2012',
                    body: 'Over a decade of focused industrial fire safety operations rooted in Bharuch, Gujarat.',
                  },
                  {
                    heading: 'Four Integrated Service Categories',
                    body: 'Equipment supply, fixed & portable system maintenance, fire safety training and industrial manpower.',
                  },
                  {
                    heading: 'Across Gujarat Coverage',
                    body: 'Supporting plants in Bharuch, Ankleshwar, Dahej, Jhagadia, Panoli, Saykha, Vadodara, Surat, Vapi and Ahmedabad.',
                  },
                  {
                    heading: 'Industrial Project Readiness',
                    body: 'Practical field familiarity with chemical, petrochemical, pharmaceutical, manufacturing and utility installations.',
                  },
                ].map((item) => (
                  <div key={item.heading} className="bg-white p-6">
                    <h3 className="font-display text-base font-bold text-[#101C2C]">
                      {item.heading}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#687385]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Core Services */}
      <section
        aria-labelledby="services-heading"
        className="border-y border-[#E2E7EE] bg-[#F4F6F8] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F36B21]">Our Core Services</p>
              <h2
                id="services-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C] sm:text-4xl"
              >
                End-to-End Industrial Fire Protection &amp; Safety Capabilities
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] hover:text-[#F36B21] whitespace-nowrap shrink-0"
            >
              <span>View All 6 Service Pages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_SERVICE_PILLARS.map((pillar) => (
              <ServiceCard key={pillar.route} pillar={pillar} />
            ))}
          </div>

          {/* Direct Links to Specialised Sub-Services */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              to="/services/fire-extinguisher-refilling"
              className="flex items-center justify-between rounded-sm border border-[#E2E7EE] bg-white px-6 py-4 transition-colors hover:border-[#101C2C]/40"
            >
              <div>
                <span className="block font-display text-base font-bold text-[#101C2C]">
                  Fire Extinguisher Refilling &amp; Hydraulic Testing
                </span>
                <span className="mt-0.5 block text-xs text-[#687385]">
                  Extinguisher recharging, CO2 cartridge refilling &amp; cylinder pressure testing
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
            </Link>

            <Link
              to="/services/fire-safety-amc"
              className="flex items-center justify-between rounded-sm border border-[#E2E7EE] bg-white px-6 py-4 transition-colors hover:border-[#101C2C]/40"
            >
              <div>
                <span className="block font-display text-base font-bold text-[#101C2C]">
                  Industrial Fire Safety AMC Contracts
                </span>
                <span className="mt-0.5 block text-xs text-[#687385]">
                  Scheduled Annual Maintenance Contracts for hydrants, sprinklers, deluge &amp; flooding systems
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#F36B21]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Industries We Serve */}
      <section aria-labelledby="industries-heading" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F36B21]">Industries We Serve</p>
              <h2
                id="industries-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C] sm:text-4xl"
              >
                Tailored Fire &amp; Safety Support for Gujarat’s Industrial Sectors
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] hover:text-[#F36B21] whitespace-nowrap shrink-0"
            >
              <span>Explore All Industries &amp; Corridors</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_DATA.map((industry) => (
              <IndustryCard
                key={industry.slug}
                title={industry.name}
                summary={industry.summary}
                route={industry.route}
                image={industry.image}
                imageAlt={industry.imageAlt}
                corridorSummary={industry.gujaratCorridors.slice(0, 3).join(' · ')}
              />
            ))}

            {/* 6th Sector Card: Infrastructure & Industrial Projects */}
            <IndustryCard
              title="Infrastructure & Industrial Projects"
              summary="Fire safety provisioning, hydrant accessories, safety personnel and site emergency readiness for new industrial plants and utilities."
              route="/industries"
              image={ASSET_IMAGES.systemMaintenance}
              imageAlt="Industrial utility fire protection pump house and piping installation"
              corridorSummary="Bharuch · Dahej · Gujarat"
            />
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose Us */}
      <section
        aria-labelledby="why-us-heading"
        className="border-y border-[#E2E7EE] bg-[#F4F6F8] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F36B21]">Why Choose Priyanshu Industrial Services</p>
            <h2
              id="why-us-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C] sm:text-4xl"
            >
              Built Around Industrial Accountability and Service Continuity
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="rounded-sm border border-[#E2E7EE] bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#F36B21] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#101C2C]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#687385]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Our Work / Projects */}
      <section aria-labelledby="projects-heading" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F36B21]">Our Work &amp; Operational Scope</p>
              <h2
                id="projects-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C] sm:text-4xl"
              >
                Representative Fire Protection, Maintenance &amp; Training Capabilities
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] hover:text-[#F36B21] whitespace-nowrap shrink-0"
            >
              <span>View Full Projects Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <ProjectGallery />
          </div>
        </div>
      </section>

      {/* Section 8: Our Process */}
      <section
        aria-labelledby="process-heading"
        className="border-y border-[#E2E7EE] bg-[#101C2C] py-16 text-white lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#F36B21]">Our Service Workflow</p>
            <h2
              id="process-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              A Structured Six-Step Industrial Execution Process
            </h2>
          </div>

          <Reveal>
            <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COMPANY.processSteps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-sm border border-white/12 bg-[#162336] p-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#F36B21] tabular-nums">
                    Step {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{step.description}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Section 9: Industries & Client Experience */}
      <section aria-labelledby="client-experience-heading" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#F36B21]">
                Industrial Experience &amp; Client Governance
              </p>
              <h2
                id="client-experience-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C] sm:text-4xl"
              >
                Serving Major Industrial Corridors Across Gujarat
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#687385]">
                Since 2012, Priyanshu Industrial Services has supported industrial operations across
                chemical, petrochemical, power transmission, manufacturing and process plant
                environments. In alignment with corporate confidentiality and brand compliance,
                client logos and named case studies are published strictly upon formal written
                approval.
              </p>
              <div className="mt-6 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-5">
                <p className="text-xs font-semibold text-[#101C2C]">
                  Company Profile Reference Notice (Pre-Launch Verification)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#687385]">
                  The company profile references prior industrial engagement across organisations
                  such as {COMPANY.profileReferenceOrganisations.join(', ')} and other Gujarat
                  industrial plants. Official client brand marks and testimonial statements remain
                  unpublished here pending written client release prior to public launch.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-sm font-bold text-[#101C2C]">
                  <MapPin className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
                  <span>Active Gujarat Industrial Service Belt</span>
                </div>
                <p className="mt-2 text-sm text-[#687385]">
                  Direct dispatch and field service coverage from our Bharuch base across ten key
                  industrial estates and manufacturing cities:
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#252B33] sm:grid-cols-2">
                  {COMPANY.industrialCorridors.map((corridor) => {
                    const hubRoute =
                      corridor.name === 'Bharuch'
                        ? '/locations/bharuch'
                        : corridor.name === 'Ankleshwar'
                          ? '/locations/ankleshwar'
                          : corridor.name === 'Dahej'
                            ? '/locations/dahej'
                            : null;

                    return (
                      <li key={corridor.name} className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-[#F36B21]"
                          aria-hidden="true"
                        />
                        {hubRoute ? (
                          <Link
                            to={hubRoute}
                            className="font-semibold text-[#101C2C] underline-offset-2 hover:text-[#F36B21] hover:underline"
                          >
                            {corridor.name}
                          </Link>
                        ) : (
                          <span>
                            <strong className="font-semibold text-[#101C2C]">{corridor.name}</strong>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E7EE] pt-4 text-xs font-semibold text-[#101C2C]">
                  <Link to="/locations/bharuch" className="hover:text-[#F36B21]">
                    Bharuch Hub →
                  </Link>
                  <Link to="/locations/ankleshwar" className="hover:text-[#F36B21]">
                    Ankleshwar GIDC →
                  </Link>
                  <Link to="/locations/dahej" className="hover:text-[#F36B21]">
                    Dahej PCPIR →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Knowledge Centre */}
      <section
        aria-labelledby="knowledge-heading"
        className="border-t border-[#E2E7EE] bg-[#F4F6F8] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#F36B21]">Knowledge Centre</p>
              <h2
                id="knowledge-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101C2C] sm:text-4xl"
              >
                Industrial Fire Safety Guides &amp; Technical Resources
              </h2>
            </div>
            <Link
              to="/knowledge-centre"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] hover:text-[#F36B21] whitespace-nowrap shrink-0"
            >
              <span>Browse All 8 Articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#E2E7EE] bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#101C2C]">
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackLabel={article.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#687385]">
                    <span className="font-semibold text-[#F36B21]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#101C2C]">
                    <Link
                      to={`/knowledge-centre/${article.slug}`}
                      className="transition-colors hover:text-[#F36B21]"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#687385]">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-2">
                    <Link
                      to={`/knowledge-centre/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C] hover:text-[#F36B21]"
                    >
                      <span>Read Technical Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Final CTA */}
      <FinalCTA />
    </>
  );
}
