import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { WORDS_OF_THE_DAY } from '../constants';

const WordOfTheDay: React.FC = () => {
  const { language } = useLanguage();
  
  // Get a word based on the day of the month
  const dayOfMonth = new Date().getDate();
  const wordIndex = (dayOfMonth - 1) % WORDS_OF_THE_DAY.length;
  const word = WORDS_OF_THE_DAY[wordIndex];

  return (
    <div className="bg-h-white/50 dark:bg-h-charcoal/30 p-6 rounded-lg border border-h-lt-teal/20 dark:border-h-slate-gray/20 shadow-lg text-center">
        <h4 className="font-arvo text-xl font-bold text-h-green dark:text-h-sage mb-2">
            {language === 'en' ? 'Gair y Dydd / Word of the Day' : 'Gair y Dydd'}
        </h4>
        <p className="font-lora text-3xl font-semibold text-h-dark-gray dark:text-h-white">
            {word.word}
        </p>
        <p className="font-raleway text-md mt-2 text-h-slate-blue dark:text-h-lt-slate-blue italic">
            "{word.meaning[language]}"
        </p>
    </div>
  );
};

export default WordOfTheDay;
