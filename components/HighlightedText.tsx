import React from 'react';

interface HighlightedTextProps {
  text: string;
  highlightClassName?: string;
}

const HighlightedText: React.FC<HighlightedTextProps> = ({ text, highlightClassName = 'text-h-pink' }) => {
  const parts = text.split(/(HiraethWeb)/);
  return (
    <>
      {parts.map((part, index) =>
        part === 'HiraethWeb' ? (
          <span key={index} className={highlightClassName}>
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
};

export default HighlightedText;
