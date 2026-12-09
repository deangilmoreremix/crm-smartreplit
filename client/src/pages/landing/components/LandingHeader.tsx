import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { Menu, X, ChevronDown, Play } from 'lucide-react';
import { useWhitelabel } from '../../../contexts/WhitelabelContext';

const LandingHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);

  // Debug logging

  const { config } = useWhitelabel();
  // Track scroll position to change header style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
      data-testid="landing-header"
      style={{ display: 'block', visibility: 'visible' }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 text-2xl font-bold text-gray-900"
            data-testid="logo-link"
          >
            <img
              src={config.logoUrl || '/smartcrm-mark.svg'}
              alt={config.logoUrl ? `${config.companyName || 'Company'} Logo` : ''}
              className="h-8 w-8 object-contain"
            />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(to right, var(--wl-primary-color, #3B82F6), var(--wl-secondary-color, #6366F1))`,
              }}
            >
              {config.companyName || 'SmartCRM'}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative">
              <button
                className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setFeaturesOpen(!featuresOpen)}
                onBlur={() => setTimeout(() => setFeaturesOpen(false), 200)}
              >
                Features{' '}
                <ChevronDown
                  size={16}
                  className={`ml-1 transition-transform ${featuresOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {featuresOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-100 p-4 w-[580px] z-[100]">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/features/ai-tools"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      AI Sales Tools
                      <Play size={12} className="ml-2 text-blue-500" aria-label="Has demo videos" />
                    </Link>
                    <Link
                      to="/features/contacts"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      Contact Management
                      <Play size={12} className="ml-2 text-blue-500" aria-label="Has demo videos" />
                    </Link>
                    <Link
                      to="/features/pipeline"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      Deal Pipeline
                      <Play size={12} className="ml-2 text-blue-500" aria-label="Has demo videos" />
                    </Link>
                    <Link
                      to="/features/ai-assistant"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      AI Assistant
                      <Play size={12} className="ml-2 text-blue-500" aria-label="Has demo videos" />
                    </Link>
                    <Link
                      to="/features/vision-analyzer"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      Vision Analyzer
                    </Link>
                    <Link
                      to="/features/image-generator"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      Image Generator
                    </Link>
                    <Link
                      to="/features/function-assistant"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      Function Assistant
                      <Play size={12} className="ml-2 text-blue-500" aria-label="Has demo videos" />
                    </Link>
                    <Link
                      to="/features/speech-to-text"
                      className="p-2 hover:bg-gray-50 rounded-md text-gray-700 hover:text-blue-600 transition-colors flex items-center"
                    >
                      Speech to Text
                    </Link>
                  </div>
                  <Link
                    to="/features"
                    className="mt-3 pt-3 border-t border-gray-100 flex items-center text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <Play size={14} className="mr-2" />
                    All features &amp; demo videos
                  </Link>
                </div>
              )}
            </div>

            <HashLink
              smooth
              to="/#pricing"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Pricing
            </HashLink>
            <Link
              to="/voice-profiles"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Voice Profiles
            </Link>
            <HashLink
              smooth
              to="/#faq"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              FAQ
            </HashLink>
            <Link to="/signin" className="text-gray-700 hover:text-blue-600 transition-colors">
              Sign In
            </Link>
            <Link
              to="/signup"
              className="text-white px-6 py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              style={{
                backgroundImage: `linear-gradient(to right, var(--wl-primary-color, #3B82F6), var(--wl-secondary-color, #6366F1))`,
              }}
            >
              Get Started
            </Link>
            {!config.logoUrl && (
              <img
                src="/smartcrm-mark-animated.svg"
                alt=""
                aria-hidden="true"
                className="h-10 w-10"
              />
            )}
          </nav>

          {/* Mobile: animated mark + menu button */}
          <div className="lg:hidden flex items-center space-x-3">
            {!config.logoUrl && (
              <img
                src="/smartcrm-mark-animated.svg"
                alt=""
                aria-hidden="true"
                className="h-8 w-8"
              />
            )}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg p-4 mt-3">
          {/* Mobile Logo */}
          <div className="flex items-center space-x-3 pb-4 border-b border-gray-100 mb-4">
            <img
              src={config.logoUrl || '/smartcrm-mark.svg'}
              alt={config.logoUrl ? `${config.companyName || 'Company'} Logo` : ''}
              className="h-6 w-6 object-contain"
            />
            <span
              className="text-lg font-bold bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(to right, var(--wl-primary-color, #3B82F6), var(--wl-secondary-color, #6366F1))`,
              }}
            >
              {config.companyName || 'SmartCRM'}
            </span>
          </div>

          <nav className="flex flex-col space-y-4">
            <Link
              to="/features/ai-tools"
              className="text-gray-700 hover:text-blue-600 transition-colors py-2"
            >
              AI Sales Tools
            </Link>
            <Link
              to="/features/contacts"
              className="text-gray-700 hover:text-blue-600 transition-colors py-2"
            >
              Contact Management
            </Link>
            <Link
              to="/features/pipeline"
              className="text-gray-700 hover:text-blue-600 transition-colors py-2"
            >
              Deal Pipeline
            </Link>
            <Link
              to="/features"
              className="text-gray-700 hover:text-blue-600 transition-colors py-2"
            >
              All features &amp; demo videos
            </Link>
            <Link to="/signin" className="text-gray-700 hover:text-blue-600 transition-colors py-2">
              Sign In
            </Link>
            <Link
              to="/signup"
              className="text-white px-6 py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg w-fit"
              style={{
                backgroundImage: `linear-gradient(to right, var(--wl-primary-color, #3B82F6), var(--wl-secondary-color, #6366F1))`,
              }}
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
