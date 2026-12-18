import React, { useRef } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import MainContent from './components/MainContent';
import { useLanguage } from './hooks/useLanguage';
import ErrorBoundary from './components/ErrorBoundary';

const SkipLink: React.FC<{ mainContentRef: React.RefObject<HTMLElement> }> = ({ mainContentRef }) => {
  const { language } = useLanguage();

  const skipText = {
    en: 'Skip to main content',
    cy: 'Neidio i\'r prif gynnwys',
  };

  const handleSkipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    mainContentRef.current?.focus();
  };

  return (
    <a
      href="#main-content"
      onClick={handleSkipToContent}
      className="absolute left-[-9999px] top-4 z-[100] bg-h-green text-h-white font-bold py-2 px-4 rounded-lg shadow-lg transition-all focus:left-4 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black"
    >
      {skipText[language]}
    </a>
  );
};


const AppContent: React.FC = () => {
  const mainContentRef = useRef<HTMLElement>(null);
  
  return (
    <div className="flex flex-col min-h-screen bg-h-white dark:bg-h-near-black text-h-dark-gray dark:text-h-white font-raleway transition-colors duration-500">
        <SkipLink mainContentRef={mainContentRef} />
        <ErrorBoundary variant="component" fallbackMessage="The header could not be loaded.">
          <Header />
        </ErrorBoundary>
        <main id="main-content" ref={mainContentRef} tabIndex={-1} className="flex-grow focus:outline-none">
          <MainContent />
        </main>
        <ErrorBoundary variant="component" fallbackMessage="The footer could not be loaded.">
          <Footer />
        </ErrorBoundary>
    </div>
  )
}

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;