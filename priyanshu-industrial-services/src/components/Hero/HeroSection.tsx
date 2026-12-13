import { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { ASSET_IMAGES, COMPANY } from '../../data/company';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const LazyFireProtectionCanvas = lazy(() => import('./FireProtectionCanvas'));

function StaticHeroVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101C2C]">
      <img
        src={ASSET_IMAGES.heroFallback}
        alt="Industrial fire protection hydrant riser, deluge valve manifold, pressure gauge and overhead sprinkler piping"
        className="h-full w-full object-cover"
        fetchPriority="high"
        referrerPolicy="no-referrer"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101C2C]/80 via-[#101C2C]/20 to-transparent p-5">
        <p className="text-xs font-medium text-slate-300">
          Industrial Fire Hydrant Riser · Deluge Assembly · Overhead Sprinkler Manifold
        </p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setCanRender3D(false);
      return;
    }

    // Avoid heavy WebGL on small/low-powered mobile screens to protect Core Web Vitals
    const isLargeEnough = window.innerWidth >= 768;
    const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 4;
    const hasWebGL = (() => {
      try {
        const c = document.createElement('canvas');
        return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
      } catch {
        return false;
      }
    })();

    if (isLargeEnough && cores >= 2 && hasWebGL) {
      // Defer 3D mount slightly past first paint so LCP headline & layout never block
      const id = window.setTimeout(() => setCanRender3D(true), 120);
      return () => window.clearTimeout(id);
    }
    setCanRender3D(false);
  }, [prefersReducedMotion]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#101C2C] text-white"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          {/* Left Column: Semantic Editorial Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:py-6">
            <p className="mb-4 text-xs font-medium tracking-wide text-slate-300">
              Established {COMPANY.establishedYear} · {COMPANY.headquarters.city}, {COMPANY.headquarters.state} · Industrial Fire &amp; Safety Partner
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-white"
            >
              Complete Industrial Fire &amp; Safety Solutions.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Protecting industrial environments through reliable fire protection systems, safety
              equipment, professional maintenance, training and manpower solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/request-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#F36B21] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#D95A16] whitespace-nowrap shrink-0"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>

            <div className="mt-10 border-t border-white/12 pt-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#F36B21]" aria-hidden="true" />
                  <span>{COMPANY.tagline}</span>
                </span>
                <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                  |
                </span>
                <span>Serving Bharuch, Ankleshwar, Dahej &amp; Gujarat</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Industrial Fire Protection Assembly */}
          <div className="lg:col-span-6">
            <div className="relative h-[340px] w-full overflow-hidden rounded-sm border border-white/12 bg-[#0D1726] sm:h-[420px] lg:h-full lg:min-h-[480px]">
              {canRender3D ? (
                <Suspense fallback={<StaticHeroVisual />}>
                  <LazyFireProtectionCanvas />
                </Suspense>
              ) : (
                <StaticHeroVisual />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-width structural capability strip below hero split */}
      <div className="border-t border-white/10 bg-[#0D1726]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
          {[
            { label: 'Established', value: 'Since 2012', sub: 'Bharuch, Gujarat' },
            { label: 'Core Practice', value: '4 Service Pillars', sub: 'Supply · AMC · Training · Manpower' },
            { label: 'Service Reach', value: 'Across Gujarat', sub: 'Major GIDC & PCPIR Corridors' },
            { label: 'Client Focus', value: 'B2B Industrial', sub: 'Chemical · Pharma · Oil & Gas' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0D1726] px-5 py-4 sm:px-6">
              <p className="text-xs text-slate-400">{item.label}</p>
              <p className="mt-1 font-display text-sm font-semibold text-white sm:text-base tabular-nums">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
