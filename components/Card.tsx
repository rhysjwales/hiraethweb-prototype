import React from 'react';
import AnimatedSection from './AnimatedSection';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', delay }) => {
  const baseClasses = 'bg-h-white/50 dark:bg-h-charcoal/30 p-8 rounded-lg border border-h-lt-teal/20 dark:border-h-slate-gray/20 shadow-lg';
  return (
    <AnimatedSection className={`${baseClasses} ${className}`.trim()} delay={delay}>
      {children}
    </AnimatedSection>
  );
};

export default Card;
