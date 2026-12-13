import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  OPERATIONAL_SHOWCASE,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from '../../data/projects';
import SafeImage from '../UI/SafeImage';

interface ProjectGalleryProps {
  limit?: number;
}

export default function ProjectGallery({ limit }: ProjectGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? OPERATIONAL_SHOWCASE
      : OPERATIONAL_SHOWCASE.filter((item) => item.category === selectedCategory);

  const visibleItems = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Interactive Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter operational scope by service category"
        className="flex flex-wrap items-center gap-1.5 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-1.5"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                isActive
                  ? 'bg-[#101C2C] text-white'
                  : 'text-[#252B33] hover:bg-white hover:text-[#101C2C]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-sm border border-[#E2E7EE] bg-white"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#101C2C]">
              <SafeImage
                src={item.image}
                alt={item.imageAlt}
                fallbackLabel={item.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#687385]">
                <span className="font-semibold text-[#F36B21]">{item.category}</span>
                <span aria-hidden="true">·</span>
                <span>{item.locationContext}</span>
              </div>

              <h3 className="mt-2 font-display text-lg font-bold text-[#101C2C]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#687385]">{item.scopeSummary}</p>

              <ul className="mt-4 space-y-1.5 border-t border-[#E2E7EE] pt-4 text-xs text-[#252B33]">
                {item.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#101C2C]"
                      aria-hidden="true"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E2E7EE] pt-4">
                <Link
                  to={item.relatedRoute}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C] hover:text-[#F36B21]"
                >
                  <span>View Related Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-2 text-[11px] text-[#687385]">{item.imageNotice}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
