import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import FinalCTA from '../../components/UI/FinalCTA';
import { KNOWLEDGE_ARTICLES, type KnowledgeArticle } from '../../data/articles';

type FilterCategory = 'All' | KnowledgeArticle['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Industrial Safety',
  'Maintenance & AMC',
  'Training & Preparedness',
  'Equipment Guide',
];

export default function KnowledgeIndexPage() {
  const [category, setCategory] = useState<FilterCategory>('All');
  const [query, setQuery] = useState('');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Knowledge Centre', path: '/knowledge-centre' },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ARTICLES.filter((article) => {
      const matchesCat = category === 'All' || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <>
      <SEOHead
        title="Industrial Fire Safety Knowledge Centre | Priyanshu Industrial Services"
        description="Practical industrial fire safety guides covering chemical plant fire protection, fire extinguisher maintenance, hydrant servicing, Fire Safety AMC, mock drills and fixed fire systems."
        path="/knowledge-centre"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#101C2C] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-semibold text-[#F36B21]">Technical Guides &amp; Awareness</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Industrial Fire Safety Knowledge Centre
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Practical technical guidance for plant EHS officers, maintenance engineers and
            industrial operations managers across Gujarat.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs & Search */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="flex flex-wrap items-center gap-1.5 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-1.5"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    category === cat
                      ? 'bg-[#101C2C] text-white'
                      : 'text-[#252B33] hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#687385]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search safety guides..."
                aria-label="Search fire safety guides"
                className="w-full rounded-sm border border-[#CFD7E2] bg-white py-2.5 pl-9 pr-3 text-sm text-[#101C2C] placeholder:text-[#687385] focus:border-[#101C2C] focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-10 text-center">
              <p className="font-display text-base font-semibold text-[#101C2C]">
                No articles match your search filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 rounded-sm border border-[#101C2C] px-4 py-2 text-xs font-semibold text-[#101C2C] hover:bg-[#101C2C] hover:text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-sm border border-[#E2E7EE] bg-white transition-colors hover:border-[#101C2C]/40"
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
                    <h2 className="mt-2 font-display text-lg font-bold text-[#101C2C]">
                      <Link
                        to={`/knowledge-centre/${article.slug}`}
                        className="transition-colors hover:text-[#F36B21]"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#687385]">
                      {article.excerpt}
                    </p>
                    <div className="mt-5 border-t border-[#E2E7EE] pt-4">
                      <Link
                        to={`/knowledge-centre/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C2C] group-hover:text-[#F36B21]"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
