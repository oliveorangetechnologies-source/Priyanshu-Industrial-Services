import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SafeImage from '../UI/SafeImage';

interface IndustryCardProps {
  title: string;
  summary: string;
  route: string;
  image: string;
  imageAlt: string;
  corridorSummary?: string;
}

export default function IndustryCard({
  title,
  summary,
  route,
  image,
  imageAlt,
  corridorSummary,
}: IndustryCardProps) {
  return (
    <Link
      to={route}
      className="group relative flex min-h-[270px] flex-col justify-end overflow-hidden rounded-sm border border-[#E2E7EE] bg-[#101C2C]"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={image}
          alt={imageAlt}
          fallbackLabel={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A121D]/92 via-[#101C2C]/55 to-[#101C2C]/15" />
      </div>

      <div className="relative z-10 p-6">
        {corridorSummary && (
          <p className="text-xs font-medium text-slate-300">{corridorSummary}</p>
        )}
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-white sm:text-xl">{title}</h3>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[#F36B21] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-200">{summary}</p>
      </div>
    </Link>
  );
}
