import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import SEOHead from '../../components/SEO/SEOHead';
import SafeImage from '../../components/UI/SafeImage';
import FaqAccordion from '../../components/UI/FaqAccordion';
import FinalCTA from '../../components/UI/FinalCTA';
import { getArticleBySlug, KNOWLEDGE_ARTICLES } from '../../data/articles';
import { buildFaqSchema, getCanonicalBaseUrl } from '../../utils/seo';

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <Navigate to="/knowledge-centre" replace />;
  }

  const baseUrl = getCanonicalBaseUrl();
  const path = `/knowledge-centre/${article.slug}`;
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Knowledge Centre', path: '/knowledge-centre' },
    { name: article.title, path },
  ];

  const related = KNOWLEDGE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: `${baseUrl}${article.image}`,
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    mainEntityOfPage: `${baseUrl}${path}`,
  };

  return (
    <>
      <SEOHead
        title={article.seoTitle}
        description={article.metaDescription}
        path={path}
        ogImage={article.image}
        ogType="article"
        breadcrumbs={breadcrumbs}
        schema={[articleSchema, buildFaqSchema(article.faqs)]}
      />

      <article>
        <header className="bg-[#101C2C] py-12 text-white lg:py-16">
          <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} dark />
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="font-semibold text-[#F36B21]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Industrial Fire Safety Reference</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[920px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="aspect-[16/9] overflow-hidden rounded-sm border border-[#E2E7EE] bg-[#101C2C]">
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              priority
              fallbackLabel={article.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-6">
            <h2 className="font-display text-base font-bold text-[#101C2C]">Key Takeaways</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#252B33]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B21]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Structured Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-[#252B33]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#252B33]">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F36B21]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Technical Guidance Note */}
          <div className="mt-10 rounded-sm border border-[#E2E7EE] bg-[#F4F6F8] p-5 text-xs leading-relaxed text-[#687385]">
            <strong className="font-semibold text-[#101C2C]">Technical Reference Note:</strong> This
            guide provides general industrial fire safety awareness. Specific equipment ratings,
            statutory intervals and engineering designs must always follow applicable Indian
            Standards (IS), local Factory Inspectorate / Fire Authority norms and a qualified site
            assessment.
          </div>

          {/* Internal Service Link */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-sm border border-[#E2E7EE] bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-[#F36B21]">Related Industrial Service</p>
              <p className="mt-1 font-display text-lg font-bold text-[#101C2C]">
                {article.relatedServiceLabel}
              </p>
            </div>
            <Link
              to={article.relatedServiceRoute}
              className="inline-flex items-center gap-2 rounded-sm bg-[#101C2C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#18273C] whitespace-nowrap shrink-0"
            >
              <span>View Service</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Article FAQs */}
          <div className="mt-12">
            <h2 className="mb-4 font-display text-2xl font-bold text-[#101C2C]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={article.faqs} />
          </div>

          <div className="mt-10 border-t border-[#E2E7EE] pt-6">
            <Link
              to="/knowledge-centre"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] hover:text-[#F36B21]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Knowledge Centre</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-[#E2E7EE] bg-[#F4F6F8] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#101C2C]">More Fire Safety Guides</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/knowledge-centre/${item.slug}`}
                className="rounded-sm border border-[#E2E7EE] bg-white p-6 transition-colors hover:border-[#101C2C]/40"
              >
                <p className="text-xs font-semibold text-[#F36B21]">{item.category}</p>
                <h3 className="mt-2 font-display text-base font-bold text-[#101C2C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#687385]">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
