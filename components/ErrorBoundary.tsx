import React, { Component, ErrorInfo, ReactNode } from 'react';
import Button from './Button';

interface Props {
  children: ReactNode;
  variant?: 'full-page' | 'component';
  fallbackMessage?: string;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  // Set default props for variant
  static defaultProps = {
    variant: 'full-page',
  };

  public static getDerivedStateFromError(_: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to an error reporting service or the console
    console.error("Uncaught error:", error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.variant === 'component') {
        const defaultMessage = 'This section could not be loaded.';
        return (
          <div role="alert" className="p-4 my-4 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-md text-center border border-red-200 dark:border-red-700/50">
            <p className="font-semibold">Something went wrong.</p>
            <p className="text-sm">{this.props.fallbackMessage || defaultMessage}</p>
          </div>
        );
      }

      return (
        <div role="alert" className="flex flex-col items-center justify-center min-h-screen bg-h-white dark:bg-h-near-black text-h-dark-gray dark:text-h-white font-raleway p-6 text-center">
          <div className="max-w-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto text-h-pink mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h1 className="font-lora text-3xl md:text-4xl font-bold text-h-green dark:text-h-sage mb-4">
              Something went wrong.
              <br />
              A aeth rhywbeth o'i le.
            </h1>
            <p className="font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue mb-8">
              We're very sorry for the inconvenience. An unexpected error occurred. Please try reloading the page.
              <br />
              Ymddiheurwn am yr anghyfleustra. Digwyddodd gwall annisgwyl. Ceisiwch ail-lwytho'r dudalen.
            </p>
            <Button onClick={this.handleReload}>
              Reload Page / Ail-lwytho'r Dudalen
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;