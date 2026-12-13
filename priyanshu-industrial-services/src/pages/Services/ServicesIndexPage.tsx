import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import FinalCTA from '../../components/UI/FinalCTA';
import { SERVICES_DATA } from '../../data/services';

export default function ServicesIndexPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  return (
    <>
      <SEOHead
        title="Industrial Fire Safety Services in Gujarat | Priyanshu Industrial Services"
        description="Explore complete industrial fire safety services from Priyanshu Industrial Services: equipment supply, system maintenance, extinguisher refilling, AMC, training and safety manpower across Gujarat."
        path="/services"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-semibold text-[#F36B21]">Industrial Services Catalogue</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Industrial Fire Safety, Maintenance, Training &amp; Manpower Services
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Select any specialised service below to review detailed equipment catalogues, industrial
            applications, service workflows, FAQs and direct quotation options.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#E2E7EE] bg-white transition-colors hover:border-[#101C2C]/40"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#101C2C]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackLabel={service.shortTitle}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#687385]">
                    <span className="font-mono font-semibold text-[#F36B21] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{service.categoryLabel}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#101C2C]">
                    <Link
                      to={service.route}
                      className="transition-colors hover:text-[#F36B21]"
                    >
                      {service.shortTitle}
                    </Link>
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#687385]">
                    {service.summary}
                  </p>
                  <div className="mt-5 border-t border-[#E2E7EE] pt-4">
                    <Link
                      to={service.route}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] group-hover:text-[#F36B21]"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
