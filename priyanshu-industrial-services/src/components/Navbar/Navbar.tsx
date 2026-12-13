import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { INDUSTRY_NAV_LINKS, SERVICE_NAV_LINKS } from '../../data/navigation';

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setIndustriesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setIndustriesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const navLinkClass = (path: string) =>
    `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#F36B21] after:transition-all after:duration-200 ${
      isActive(path)
        ? 'text-[#101C2C] after:w-full'
        : 'text-[#252B33] hover:text-[#101C2C] after:w-0 hover:after:w-full'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E7EE] bg-white/98">
      <div
        ref={dropdownRef}
        className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px] lg:gap-8 lg:px-8"
      >
        {/* Zone 1: Clean single-line brand wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          aria-label="Priyanshu Industrial Services Home"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="4" fill="#101C2C" />
            <path
              d="M18 6L28 10.5V18.5C28 24.8 23.7 29.6 18 31.2C12.3 29.6 8 24.8 8 18.5V10.5L18 6Z"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="18" cy="17.5" r="4.5" stroke="#F36B21" strokeWidth="1.8" />
            <path
              d="M18 11.5V14M18 21V23.5M12 17.5H14.5M21.5 17.5H24"
              stroke="#F36B21"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-base font-bold tracking-tight text-[#101C2C] sm:text-[17px]">
            Priyanshu Industrial Services
          </span>
        </Link>

        {/* Zone 2: Single-line primary navigation links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
          <Link to="/" className={navLinkClass('/')}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass('/about')}>
            About Us
          </Link>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setServicesOpen((o) => !o);
                setIndustriesOpen(false);
              }}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 ${navLinkClass('/services')}`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-[380px] rounded-sm border border-[#E2E7EE] bg-white p-2 shadow-lg">
                <div className="border-b border-[#E2E7EE] px-3 py-2">
                  <Link
                    to="/services"
                    className="text-xs font-semibold text-[#F36B21] hover:underline"
                  >
                    View All Industrial Fire &amp; Safety Services →
                  </Link>
                </div>
                <ul className="mt-1 space-y-0.5">
                  {SERVICE_NAV_LINKS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="block rounded-sm px-3 py-2.5 transition-colors hover:bg-[#F4F6F8]"
                      >
                        <span className="block text-sm font-semibold text-[#101C2C]">
                          {item.label}
                        </span>
                        {item.description && (
                          <span className="mt-0.5 block text-xs leading-snug text-[#687385]">
                            {item.description}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIndustriesOpen((o) => !o);
                setServicesOpen(false);
              }}
              aria-expanded={industriesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 ${navLinkClass('/industries')}`}
            >
              <span>Industries</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  industriesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {industriesOpen && (
              <div className="absolute left-0 top-full mt-3 w-[340px] rounded-sm border border-[#E2E7EE] bg-white p-2 shadow-lg">
                <div className="border-b border-[#E2E7EE] px-3 py-2">
                  <Link
                    to="/industries"
                    className="text-xs font-semibold text-[#F36B21] hover:underline"
                  >
                    All Industries &amp; Gujarat Coverage →
                  </Link>
                </div>
                <ul className="mt-1 space-y-0.5">
                  {INDUSTRY_NAV_LINKS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="block rounded-sm px-3 py-2.5 transition-colors hover:bg-[#F4F6F8]"
                      >
                        <span className="block text-sm font-semibold text-[#101C2C]">
                          {item.label}
                        </span>
                        {item.description && (
                          <span className="mt-0.5 block text-xs leading-snug text-[#687385]">
                            {item.description}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link to="/projects" className={navLinkClass('/projects')}>
            Projects
          </Link>
          <Link to="/knowledge-centre" className={navLinkClass('/knowledge-centre')}>
            Knowledge Centre
          </Link>
          <Link to="/contact" className={navLinkClass('/contact')}>
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/request-a-quote"
            className="hidden rounded-sm bg-[#F36B21] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D95A16] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2E7EE] text-[#101C2C] transition-colors hover:bg-[#F4F6F8] lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#E2E7EE] bg-white px-4 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-4">
            <div className="flex flex-col space-y-2 border-b border-[#E2E7EE] pb-4">
              <Link to="/" className="py-1.5 text-base font-semibold text-[#101C2C]">
                Home
              </Link>
              <Link to="/about" className="py-1.5 text-base font-semibold text-[#101C2C]">
                About Us
              </Link>
              <Link to="/projects" className="py-1.5 text-base font-semibold text-[#101C2C]">
                Projects
              </Link>
              <Link to="/knowledge-centre" className="py-1.5 text-base font-semibold text-[#101C2C]">
                Knowledge Centre
              </Link>
              <Link to="/contact" className="py-1.5 text-base font-semibold text-[#101C2C]">
                Contact
              </Link>
            </div>

            <div className="border-b border-[#E2E7EE] pb-4">
              <Link to="/services" className="text-xs font-semibold text-[#F36B21]">
                Services
              </Link>
              <ul className="mt-2 space-y-1.5">
                {SERVICE_NAV_LINKS.map((s) => (
                  <li key={s.to}>
                    <Link to={s.to} className="block py-1 text-sm font-medium text-[#252B33]">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-b border-[#E2E7EE] pb-4">
              <Link to="/industries" className="text-xs font-semibold text-[#F36B21]">
                Industries We Serve
              </Link>
              <ul className="mt-2 space-y-1.5">
                {INDUSTRY_NAV_LINKS.map((ind) => (
                  <li key={ind.to}>
                    <Link to={ind.to} className="block py-1 text-sm font-medium text-[#252B33]">
                      {ind.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/request-a-quote"
              className="block w-full rounded-sm bg-[#F36B21] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#D95A16]"
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
