import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Language } from '../types';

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

export default LanguageToggle;
