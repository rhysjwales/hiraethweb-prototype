import React from 'react';

// Combine props for both anchor and button elements
type ButtonProps = React.PropsWithChildren<{
  href?: string;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>>;


const Button: React.FC<ButtonProps> = ({ href, children, className, ...props }) => {
  const baseClasses = "inline-block bg-h-green text-h-white font-arvo font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-h-green/90 dark:bg-h-sage dark:text-h-near-black dark:hover:bg-h-sage/90 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black disabled:bg-gray-400 disabled:scale-100 disabled:cursor-not-allowed";
  
  const combinedClassName = `${baseClasses} ${className || ''}`.trim();

  if (href) {
    // Filter out props that are not valid for an anchor tag from button attributes.
    const { type, disabled, ...anchorProps } = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <a href={href} className={combinedClassName} {...anchorProps as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
};

export default Button;
