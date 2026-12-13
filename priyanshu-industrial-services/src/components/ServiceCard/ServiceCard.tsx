import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CoreServicePillar } from '../../data/services';
import SafeImage from '../UI/SafeImage';

interface ServiceCardProps {
  pillar: CoreServicePillar;
}

export default function ServiceCard({ pillar }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[#E2E7EE] bg-white transition-colors hover:border-[#101C2C]/35">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#101C2C]">
        <SafeImage
          src={pillar.image}
          alt={pillar.imageAlt}
          fallbackLabel={pillar.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs font-medium text-[#687385] tabular-nums">
          {pillar.number}. Service Division
        </p>
        <h3 className="mt-2 font-display text-xl font-bold text-[#101C2C]">
          <Link to={pillar.route} className="hover:text-[#F36B21] transition-colors">
            {pillar.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#687385]">{pillar.shortDescription}</p>

        <ul className="mt-5 space-y-2 border-t border-[#E2E7EE] pt-4 text-sm text-[#252B33]">
          {pillar.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F36B21]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-2">
          <Link
            to={pillar.route}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] transition-colors group-hover:text-[#F36B21]"
          >
            <span>Explore Service</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
