import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { Brain, Users, BarChart3, Zap, Search, Image, Mail, ArrowRight, Play } from 'lucide-react';
import { openVideo } from '../../lib/videoEvents';
import { WhitelabelButton } from '../../types/whitelabel';
import { useTheme } from '../../contexts/ThemeContext';

interface ParallaxHeroProps {
  title?: string;
  subtitle?: string;
  ctaButtons?: WhitelabelButton[];
}

const ParallaxHero: React.FC<ParallaxHeroProps> = ({
  title = "Experience the Future of Sales Technology",
  subtitle = "Unlock advanced AI contact intelligence with automated enrichment, smart scoring, custom fields, comprehensive activity tracking, HD video calling, and powerful bulk operations to supercharge your sales pipeline.",
  ctaButtons = []
}) => {
  const { isDark } = useTheme();
  const [hasRendered, setHasRendered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  // Track when component has rendered
  useEffect(() => {
    setHasRendered(true);
    // Trigger entrance animation
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  // Parallax: write one CSS variable per animation frame instead of re-rendering React on every scroll event.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const container = containerRef.current;
      const icons = iconsRef.current;
      if (!container || !icons) return;
      const { top } = container.getBoundingClientRect();
      // Only move while the hero is on screen
      if (top < window.innerHeight && top > -container.clientHeight) {
        icons.style.setProperty('--parallax-y', String(window.scrollY));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const parallaxItems = [
    { 
      icon: <Brain size={40} className={isDark ? "text-primary" : "text-indigo-600"} />, 
      speed: 0.3, 
      startY: 20, 
      startX: 20,
      label: 'AI Enrichment' 
    },
    { 
      icon: <Users size={32} className={isDark ? "text-blue-400" : "text-blue-600"} />, 
      speed: 0.2, 
      startY: 60, 
      startX: 15,
      label: 'Lead Scoring' 
    },
    { 
      icon: <BarChart3 size={36} className={isDark ? "text-purple-400" : "text-purple-600"} />, 
      speed: 0.4, 
      startY: 30, 
      startX: 80,
      label: 'Analytics' 
    },
    { 
      icon: <Zap size={30} className={isDark ? "text-amber-400" : "text-amber-600"} />, 
      speed: 0.25, 
      startY: 70, 
      startX: 85,
      label: 'Automation' 
    },
    { 
      icon: <Search size={28} className={isDark ? "text-cyan-400" : "text-cyan-600"} />, 
      speed: 0.15, 
      startY: 50, 
      startX: 10,
      label: 'Custom Fields' 
    },
    { 
      icon: <Image size={34} className={isDark ? "text-emerald-400" : "text-emerald-600"} />, 
      speed: 0.35, 
      startY: 80, 
      startX: 70,
      label: 'Timeline' 
    },
    { 
      icon: <Mail size={30} className={isDark ? "text-rose-400" : "text-rose-600"} />, 
      speed: 0.3, 
      startY: 40, 
      startX: 90, 
      label: 'Video Calls'
    }
  ];

  // Log the rendering state and elements
  useEffect(() => {
    // Component mounted - debug info can be removed in production
  }, [hasRendered]);

  return (
    <div 
      ref={containerRef}
      className={`relative min-h-[600px] overflow-hidden ${isDark ? 'bg-gradient-to-b from-slate-900 to-slate-800' : 'bg-gradient-to-b from-gray-50 to-indigo-50'} py-24`}
    >
      {/* Parallax Elements */}
      <div ref={iconsRef} className="absolute inset-0 pointer-events-none">
        {parallaxItems.map((item, index) => (
          <div
            key={index}
            className="absolute flex flex-col items-center gpu-accelerated"
            style={{
              top: `${item.startY}%`,
              left: `${item.startX}%`,
              transform: `translate3d(0, calc(var(--parallax-y, 0) * ${item.speed}px), 0)`,
              willChange: 'transform'
            }}
          >
            <div className={`p-4 ${isDark ? 'bg-slate-800' : 'bg-white'} rounded-full shadow-lg`}>
              {item.icon}
            </div>
            <div className={`mt-2 px-3 py-1 ${isDark ? 'bg-slate-800/80' : 'bg-white/80'} backdrop-blur-sm rounded-full text-xs font-medium ${isDark ? 'text-white' : 'text-gray-700'}`}>
              {item.label}
            </div>
          </div>
        ))}
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className={`text-4xl md:text-6xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6 leading-tight`}>
            {title.includes('Sales Technology') ? (
              <><span className={isDark ? 'text-white' : 'text-gray-900'}>Experience the Future of </span><span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">Sales Technology</span></>
            ) : (
              title
            )}
          </h1>

          <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-12`}>
            {subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {ctaButtons.length > 0 ? (
              ctaButtons.map((button) => (
                <Link
                  key={button.id}
                  to={button.url}
                  style={{ backgroundColor: button.color }}
                  className="
                    px-8 py-4 text-white font-medium rounded-xl
                    hover:shadow-lg transition duration-300 transform hover:translate-y-[-2px]
                    flex items-center
                  "
                >
                  {button.text} <ArrowRight size={18} className="ml-2" />
                </Link>
              ))
            ) : (
              <>
                <Link to="/signin" className="
                  px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl
                  hover:shadow-lg transition duration-300 transform hover:translate-y-[-2px]
                  flex items-center
                ">
                  Sign In to SmartCRM <ArrowRight size={18} className="ml-2" />
                </Link>

                <HashLink to="#features" className={`
                  px-8 py-4 ${isDark ? 'bg-slate-800 text-primary border-slate-600' : 'bg-white text-indigo-600 font-medium rounded-xl border border-indigo-200'}
                  hover:border-indigo-300 hover:shadow-md transition duration-300 transform hover:translate-y-[-2px]
                `}>
                  Explore Features
                </HashLink>

                <button
                  type="button"
                  onClick={() => openVideo('trailer', 'hero')}
                  className={`px-8 py-4 rounded-xl font-medium flex items-center gap-2 border transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${isDark ? 'bg-transparent text-white border-slate-500' : 'bg-transparent text-gray-800 border-gray-300'}`}
                >
                  <Play size={18} aria-hidden="true" /> Watch the 70-second trailer
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Gradient orbs */}
      <div className={`absolute top-1/4 left-1/4 w-40 h-40 ${isDark ? 'bg-blue-600' : 'bg-blue-300'} rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse`} style={{animationDuration: '8s'}}></div>
      <div className={`absolute bottom-1/4 right-1/4 w-60 h-60 ${isDark ? 'bg-indigo-600' : 'bg-indigo-300'} rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse`} style={{animationDuration: '12s', animationDelay: '1s'}}></div>
    </div>
  );
};

export default ParallaxHero;