import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { Menu, X, ChevronDown, Play } from 'lucide-react';
import { useWhitelabel } from '../../../contexts/WhitelabelContext';
import { useLandingSmoothScroll } from '../../../hooks/useLandingSmoothScroll';
import { useSectionReveal } from '../../../hooks/useSectionReveal';

const FEATURE_LINKS: { to: string; label: string; demo?: boolean }[] = [
  { to: '/features/ai-tools', label: 'AI Sales Tools', demo: true },
  { to: '/features/contacts', label: 'Contact Management', demo: true },
  { to: '/features/pipeline', label: 'Deal Pipeline', demo: true },
  { to: '/features/ai-assistant', label: 'AI Assistant', demo: true },
  { to: '/features/vision-analyzer', label: 'Vision Analyzer' },
  { to: '/features/image-generator', label: 'Image Generator' },
  { to: '/features/function-assistant', label: 'Function Assistant', demo: true },
  { to: '/features/speech-to-text', label: 'Speech to Text' },
];

const navLink =
  'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';

const gradient = {
  backgroundImage:
    'linear-gradient(to right, var(--wl-primary-color, #2563EB), var(--wl-secondary-color, #4F46E5))',
};

const LandingHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const { config } = useWhitelabel();
  // Every page with this header gets native window scrolling (+ Lenis unless reduced motion)
  useLandingSmoothScroll();
  useSectionReveal();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFeaturesOpen(false);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const companyName = config.companyName || 'SmartCRM';
  // Whitelabel logo if configured, otherwise the SmartCRM app icon, so a logo is always visible.
  const logoSrc = config.logoUrl || '/icon.svg';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow duration-200 ${
        isScrolled ? 'border-slate-200 shadow-sm' : 'border-slate-200/70'
      }`}
      data-testid="landing-header"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          data-testid="logo-link"
          aria-label={`${companyName} home`}
        >
          <img
            src={logoSrc}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="text-xl font-bold tracking-tight text-slate-900">{companyName}</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <div className="relative">
            <button
              type="button"
              className={`${navLink} flex items-center`}
              aria-expanded={featuresOpen}
              aria-haspopup="true"
              onClick={() => setFeaturesOpen(!featuresOpen)}
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node | null)) {
                  setFeaturesOpen(false);
                }
              }}
            >
              Features
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`ml-1 transition-transform ${featuresOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {featuresOpen && (
              <div
                className="absolute left-0 top-full z-[100] mt-2 w-[580px] rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
                onBlur={(e) => {
                  if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node | null)) {
                    setFeaturesOpen(false);
                  }
                }}
              >
                <div className="grid grid-cols-2 gap-1">
                  {FEATURE_LINKS.map((f) => (
                    <Link
                      key={f.to}
                      to={f.to}
                      onClick={() => setFeaturesOpen(false)}
                      className="flex items-center rounded-lg p-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-700"
                    >
                      {f.label}
                      {f.demo && (
                        <Play
                          size={12}
                          className="ml-2 text-blue-500"
                          role="img"
                          aria-label="Has demo videos"
                        />
                      )}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/features"
                  onClick={() => setFeaturesOpen(false)}
                  className="mt-3 flex items-center border-t border-slate-100 pt-3 text-sm font-medium text-blue-700 hover:text-blue-800"
                >
                  <Play size={14} className="mr-2" aria-hidden="true" />
                  All features &amp; demo videos
                </Link>
              </div>
            )}
          </div>

          <HashLink smooth to="/#pricing" className={navLink}>
            Pricing
          </HashLink>
          <HashLink smooth to="/#faq" className={navLink}>
            FAQ
          </HashLink>
          <Link to="/signin" className={navLink}>
            Sign In
          </Link>
          <Link
            to="/signup"
            className="ml-2 rounded-lg px-5 py-2 text-sm font-semibold text-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            style={gradient}
          >
            Get Started
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="landing-mobile-menu"
        >
          {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          id="landing-mobile-menu"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white p-4 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {FEATURE_LINKS.slice(0, 3).map((f) => (
              <Link
                key={f.to}
                to={f.to}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-700"
              >
                {f.label}
              </Link>
            ))}
            <Link
              to="/features"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-700"
            >
              All features &amp; demo videos
            </Link>
            <HashLink
              smooth
              to="/#pricing"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-700"
            >
              Pricing
            </HashLink>
            <HashLink
              smooth
              to="/#faq"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-700"
            >
              FAQ
            </HashLink>
            <Link
              to="/signin"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-slate-700 hover:bg-slate-50 hover:text-blue-700"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 rounded-lg px-5 py-2.5 text-center font-semibold text-white shadow-sm"
              style={gradient}
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default LandingHeader;
