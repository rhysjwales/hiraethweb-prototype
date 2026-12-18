import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import { Theme, Language } from '../types';
import { NAV_LINKS } from '../constants';

// From ThemeToggle.tsx
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full text-h-slate-blue dark:text-h-dusty-blue hover:bg-h-lt-teal/20 dark:hover:bg-h-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black"
      aria-label="Toggle theme"
    >
      {theme === Theme.Light ? <MoonIcon /> : <SunIcon />}
    </button>
  );
};

// From LanguageToggle.tsx
const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9" />
    </svg>
);

const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === Language.EN ? Language.CY : Language.EN);
  };

  const buttonText = language === Language.EN ? 'CY' : 'EN';
  const ariaLabel = language === Language.EN ? 'Switch to Welsh' : 'Switch to English';

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 p-2 rounded-md font-open-sans font-semibold text-sm text-h-slate-blue dark:text-h-dusty-blue hover:bg-h-lt-teal/20 dark:hover:bg-h-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black"
      aria-label={ariaLabel}
    >
      <GlobeIcon />
      <span>{buttonText}</span>
    </button>
  );
};

// Original Header Icons
const HamburgerIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
);

const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);


const Header: React.FC = () => {
  const { language } = useLanguage();
  const links = NAV_LINKS[language];
  const [activeLink, setActiveLink] = React.useState('#home');
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const logoAriaLabel = {
    en: 'HiraethWeb, scroll to top',
    cy: 'HiraethWeb, sgroliwch i\'r brig',
  };
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  React.useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  React.useEffect(() => {
    const sectionIds = links.map(link => link.href.substring(1)).filter(Boolean);
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-80px 0px -60% 0px',
      }
    );

    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, [links]);

  return (
    <>
      <header className="bg-h-white/80 dark:bg-h-near-black/80 backdrop-blur-sm sticky top-0 z-50 border-b border-h-lt-teal/20 dark:border-h-slate-gray/20">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-lora text-2xl font-bold text-h-pink cursor-pointer rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black"
            aria-label={logoAriaLabel[language]}
          >
            HiraethWeb
          </button>
          <nav className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-8 font-open-sans font-semibold text-h-slate-blue dark:text-h-dusty-blue">
              {links.map((link) => {
                const isActive = activeLink === link.href;
                return (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className={`relative transition-colors rounded-sm after:content-[''] after:absolute after:block after:w-full after:h-[2px] after:bottom-[-4px] after:left-0 after:bg-h-green dark:after:bg-h-sage after:origin-left after:transition-transform after:duration-300 focus:outline-none ${
                      isActive
                        ? 'text-h-green dark:text-h-sage after:scale-x-100'
                        : 'hover:text-h-green dark:hover:text-h-sage after:scale-x-0 hover:after:scale-x-100 focus:text-h-green dark:focus:text-h-sage focus:after:scale-x-100'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              )})}
            </ul>
          </nav>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <LanguageToggle />
            <div className="md:hidden">
                <button 
                    onClick={toggleMenu}
                    className="p-2 rounded-full text-h-slate-blue dark:text-h-dusty-blue hover:bg-h-lt-teal/20 dark:hover:bg-h-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
                </button>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-h-white/80 dark:bg-h-near-black/80 backdrop-blur-lg transition-opacity duration-300 md:hidden ${
            isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleMenu}
        aria-hidden={!isMenuOpen}
      >
        <nav className="flex flex-col items-center justify-center h-full">
            <ul className="flex flex-col items-center space-y-8 font-open-sans font-bold text-2xl text-h-slate-blue dark:text-h-dusty-blue">
                {links.map((link) => (
                    <li key={link.name}>
                        <a 
                            href={link.href} 
                            onClick={toggleMenu}
                            className="p-2"
                        >
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
      </div>
    </>
  );
};

export default Header;
