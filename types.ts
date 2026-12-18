export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

export enum Language {
  EN = 'en',
  CY = 'cy', // Cymraeg (Welsh)
}

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

export interface GeminiAnalysisResult {
  category: 'Project Proposal' | 'General Question' | 'Feedback' | 'Other';
  sentiment: 'Positive' | 'Neutral' | 'Negative';
}
