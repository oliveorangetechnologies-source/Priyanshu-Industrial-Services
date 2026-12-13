import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import ProjectGallery from '../../components/ProjectGallery/ProjectGallery';
import FinalCTA from '../../components/UI/FinalCTA';
import { COMPANY } from '../../data/company';

export default function ProjectsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
  ];

  return (
    <>
      <SEOHead
        title="Projects & Industrial Capabilities | Priyanshu Industrial Services"
        description="Explore Priyanshu Industrial Services operational scope across fire safety equipment supply, fire system maintenance, fire safety training and industrial projects in Gujarat."
        path="/projects"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-semibold text-[#F36B21]">Our Work &amp; Field Capabilities</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Industrial Fire Protection Execution Across Gujarat
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Filter our operational scope across equipment supply, fixed system maintenance, fire
            safety training and industrial facility support.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-5">
            <p className="text-xs font-semibold text-[#101C2C]">
              Client Confidentiality &amp; Photography Governance
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#687385]">
              Industrial sites operate under strict photography and confidentiality rules. The
              gallery below documents our verified service scope using representative engineering
              visuals; client-specific photographs and named industrial project references
              (including organisations listed in our company profile such as{' '}
              {COMPANY.profileReferenceOrganisations.join(', ')}) are added strictly upon formal
              written client approval.
            </p>
          </div>

          <ProjectGallery />
        </div>
      </section>

      <FinalCTA
        headline="Need a Site Assessment for Your Industrial Plant?"
        description="Connect with our Bharuch engineering team to discuss equipment provisioning, AMC maintenance, fire safety training or safety manpower."
      />
    </>
  );
}
