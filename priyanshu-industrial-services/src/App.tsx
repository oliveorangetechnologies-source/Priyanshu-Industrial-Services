import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SiteLayout from './components/Layout/SiteLayout';
import HomePage from './pages/Home/HomePage';
import { initializeAnalytics } from './utils/analytics';

// Route-level code splitting for Core Web Vitals performance
const AboutPage = lazy(() => import('./pages/About/AboutPage'));
const ServicesIndexPage = lazy(() => import('./pages/Services/ServicesIndexPage'));
const ServiceDetailPage = lazy(() => import('./pages/Services/ServiceDetailPage'));
const IndustriesIndexPage = lazy(() => import('./pages/Industries/IndustriesIndexPage'));
const IndustryDetailPage = lazy(() => import('./pages/Industries/IndustryDetailPage'));
const ProjectsPage = lazy(() => import('./pages/Projects/ProjectsPage'));
const KnowledgeIndexPage = lazy(() => import('./pages/KnowledgeCentre/KnowledgeIndexPage'));
const ArticleDetailPage = lazy(() => import('./pages/KnowledgeCentre/ArticleDetailPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const RequestQuotePage = lazy(() => import('./pages/Contact/RequestQuotePage'));
const LocationDetailPage = lazy(() => import('./pages/Locations/LocationDetailPage'));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/Legal/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const TermsPage = lazy(() =>
  import('./pages/Legal/LegalPages').then((m) => ({ default: m.TermsPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/Legal/LegalPages').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="mx-auto flex min-h-[420px] max-w-[1280px] items-center justify-center px-4">
      <p className="text-sm font-medium text-[#687385]">Loading page...</p>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    initializeAnalytics();
  }, []);

  return (
    <BrowserRouter>
      <SiteLayout>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Services Routes */}
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route
              path="/services/fire-safety-equipment-supply"
              element={<ServiceDetailPage slug="fire-safety-equipment-supply" />}
            />
            <Route
              path="/services/fire-equipment-maintenance"
              element={<ServiceDetailPage slug="fire-equipment-maintenance" />}
            />
            <Route
              path="/services/fire-extinguisher-refilling"
              element={<ServiceDetailPage slug="fire-extinguisher-refilling" />}
            />
            <Route
              path="/services/fire-safety-amc"
              element={<ServiceDetailPage slug="fire-safety-amc" />}
            />
            <Route
              path="/services/fire-safety-training"
              element={<ServiceDetailPage slug="fire-safety-training" />}
            />
            <Route
              path="/services/industrial-safety-manpower"
              element={<ServiceDetailPage slug="industrial-safety-manpower" />}
            />

            {/* Industries Routes */}
            <Route path="/industries" element={<IndustriesIndexPage />} />
            <Route path="/industries/chemical" element={<IndustryDetailPage slug="chemical" />} />
            <Route
              path="/industries/pharmaceutical"
              element={<IndustryDetailPage slug="pharmaceutical" />}
            />
            <Route
              path="/industries/manufacturing"
              element={<IndustryDetailPage slug="manufacturing" />}
            />
            <Route path="/industries/oil-gas" element={<IndustryDetailPage slug="oil-gas" />} />
            <Route
              path="/industries/warehousing"
              element={<IndustryDetailPage slug="warehousing" />}
            />

            {/* Projects & Knowledge Centre */}
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/knowledge-centre" element={<KnowledgeIndexPage />} />
            <Route path="/knowledge-centre/:slug" element={<ArticleDetailPage />} />

            {/* Gujarat Regional Service Hubs */}
            <Route path="/locations/bharuch" element={<LocationDetailPage slug="bharuch" />} />
            <Route
              path="/locations/ankleshwar"
              element={<LocationDetailPage slug="ankleshwar" />}
            />
            <Route path="/locations/dahej" element={<LocationDetailPage slug="dahej" />} />

            {/* Contact, Quotation & Legal */}
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/request-a-quote" element={<RequestQuotePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />

            {/* Proper 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </SiteLayout>
    </BrowserRouter>
  );
}
