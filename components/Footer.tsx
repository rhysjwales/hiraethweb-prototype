import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { CONTENT } from '../constants';
import HighlightedText from './HighlightedText';

const Footer: React.FC = () => {
  const { language } = useLanguage();
  const footerText = CONTENT.footer[language];

  return (
    <footer className="bg-h-sage/20 dark:bg-h-charcoal/30 border-t border-h-lt-teal/20 dark:border-h-slate-gray/20">
      <div className="container mx-auto px-6 py-8 text-center text-h-slate-blue dark:text-h-blue-gray">
        <p className="font-raleway text-sm">
          <HighlightedText text={footerText} highlightClassName="font-semibold text-h-pink" />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
