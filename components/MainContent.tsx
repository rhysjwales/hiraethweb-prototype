import React from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { useLanguage } from '../hooks/useLanguage';
import { CONTENT, WORDS_OF_THE_DAY } from '../constants';
import { GeminiAnalysisResult } from '../types';
import AnimatedSection from './AnimatedSection';
import HighlightedText from './HighlightedText';
import Button from './Button';
import Card from './Card';
import ErrorBoundary from './ErrorBoundary';

// From WordOfTheDay.tsx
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


// From ContactForm.tsx
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ContactForm: React.FC = () => {
    const { language } = useLanguage();
    const c = CONTENT.contact;

    const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [analysisResult, setAnalysisResult] = React.useState<GeminiAnalysisResult | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formData.message) return;

        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);

        const prompt = `Analyze the following user message from a website contact form. Based on the content, determine the category and sentiment. The possible categories are "Project Proposal", "General Question", "Feedback", or "Other". The possible sentiments are "Positive", "Neutral", or "Negative".
        
Message: "${formData.message}"

Return the analysis as a JSON object.`;

        try {
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            category: {
                                type: Type.STRING,
                                enum: ["Project Proposal", "General Question", "Feedback", "Other"],
                            },
                            sentiment: {
                                type: Type.STRING,
                                enum: ["Positive", "Neutral", "Negative"],
                            },
                        },
                        required: ["category", "sentiment"]
                    },
                },
            });

            const resultJson = JSON.parse(response.text);
            setAnalysisResult(resultJson);
            setFormData({ name: '', email: '', message: '' }); // Clear form on success
        } catch (err) {
            console.error("Gemini API error:", err);
            setError(c.response.error[language]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const sentimentColors = {
        Positive: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
        Neutral: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
        Negative: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300',
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
                <h2 className="font-arvo text-3xl font-bold text-h-green dark:text-h-sage mb-4">
                    {c.title[language]}
                </h2>
                <p className="font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue">
                    {c.description[language]}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-h-slate-blue dark:text-h-dusty-blue mb-2">{c.form.name[language]}</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} required className="w-full px-4 py-2 bg-h-white/80 dark:bg-h-charcoal/50 border border-h-lt-teal/50 dark:border-h-slate-gray/50 rounded-md focus:ring-h-green focus:border-h-green transition" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-h-slate-blue dark:text-h-dusty-blue mb-2">{c.form.email[language]}</label>
                        <input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} required className="w-full px-4 py-2 bg-h-white/80 dark:bg-h-charcoal/50 border border-h-lt-teal/50 dark:border-h-slate-gray/50 rounded-md focus:ring-h-green focus:border-h-green transition" />
                    </div>
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-h-slate-blue dark:text-h-dusty-blue mb-2">{c.form.message[language]}</label>
                    <textarea name="message" id="message" rows={5} value={formData.message} onChange={handleInputChange} required className="w-full px-4 py-2 bg-h-white/80 dark:bg-h-charcoal/50 border border-h-lt-teal/50 dark:border-h-slate-gray/50 rounded-md focus:ring-h-green focus:border-h-green transition"></textarea>
                </div>
                <div className="text-center">
                    <Button
                        type="submit"
                        disabled={isLoading}
                        >
                        {isLoading ? c.form.submitting[language] : c.form.submit[language]}
                    </Button>
                </div>
            </form>

            {error && (
                <div className="mt-8 p-4 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-md text-center" role="alert">
                    {error}
                </div>
            )}
            
            {analysisResult && (
                <div className="mt-8 p-6 bg-h-white/50 dark:bg-h-charcoal/30 border border-h-lt-teal/20 dark:border-h-slate-gray/20 rounded-lg shadow-lg animate-fade-in" role="status">
                    <h3 className="font-arvo text-xl font-bold text-h-green dark:text-h-sage mb-4 text-center">{c.response.thanks[language]}</h3>
                    <div className="bg-h-sage/20 dark:bg-h-charcoal/50 p-4 rounded-md">
                        <h4 className="font-open-sans font-semibold text-center text-h-slate-blue dark:text-h-dusty-blue mb-3">{c.response.title[language]}</h4>
                        <div className="flex justify-around text-center">
                            <div>
                                <p className="text-sm font-semibold text-h-slate-blue dark:text-h-lt-slate-blue">{c.response.category[language]}</p>
                                <p className="font-bold text-h-dark-gray dark:text-h-white">{analysisResult.category}</p>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-h-slate-blue dark:text-h-lt-slate-blue">{c.response.sentiment[language]}</p>
                                <p className={`font-bold px-2 py-1 mt-1 rounded-md text-sm ${sentimentColors[analysisResult.sentiment]}`}>{analysisResult.sentiment}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


const MainContent: React.FC = () => {
  const { language } = useLanguage();
  const c = CONTENT;

  return (
    <div key={language} className="animate-fade-in">
      {/* Hero Section */}
      <ErrorBoundary variant="component">
        <div id="home" className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-center text-h-white px-6">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-fixed" 
            style={{ backgroundImage: "url('https://picsum.photos/seed/eryri/1920/1080')" }}
          ></div>
          <div className="absolute inset-0 bg-h-near-black/60"></div>
          <AnimatedSection className="relative">
            <h1 className="font-lora text-4xl md:text-6xl font-bold leading-tight drop-shadow-2xl">
              {c.hero.title[language]}
            </h1>
            <p className="font-lora text-xl md:text-2xl mt-4 max-w-3xl mx-auto drop-shadow-lg">
              {c.hero.subtitle[language]}
            </p>
            <div className="mt-8">
              <Button href="#contact">{c.hero.cta[language]}</Button>
            </div>
          </AnimatedSection>
        </div>
      </ErrorBoundary>

      <div className="container mx-auto px-6 py-16 md:py-24 space-y-24">
        {/* Introduction Section */}
        <ErrorBoundary variant="component">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <h2 className="font-arvo text-3xl font-bold text-h-green dark:text-h-sage mb-4">
              {c.intro.title[language]}
            </h2>
            <div className="space-y-4 font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue">
              <p><HighlightedText text={c.intro.p1[language]} /></p>
              <p><HighlightedText text={c.intro.p2[language]} /></p>
            </div>
          </AnimatedSection>
        </ErrorBoundary>
        
        {/* About Us Section */}
        <ErrorBoundary variant="component">
          <div id="about" className="bg-h-sage/20 dark:bg-h-charcoal/30 py-16 md:py-24 rounded-lg scroll-mt-20">
              <div className="max-w-4xl mx-auto px-6 space-y-16">
                  {/* Part 1: Philosophy */}
                  <AnimatedSection className="text-center">
                      <h3 className="font-lora text-lg md:text-xl font-semibold uppercase tracking-widest text-h-slate-blue dark:text-h-dusty-blue mb-2">
                          {c.about.philosophy.title[language]}
                      </h3>
                      <h2 className="font-arvo text-3xl md:text-4xl font-bold text-h-green dark:text-h-sage mb-4">
                          <HighlightedText text={c.about.philosophy.subtitle[language]} />
                      </h2>
                      <div className="space-y-4 font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue">
                          <p><HighlightedText text={c.about.philosophy.p1[language]} /></p>
                          <p>{c.about.philosophy.p2[language]}</p>
                      </div>
                  </AnimatedSection>

                  {/* Part 2: Story */}
                  <AnimatedSection className="text-center">
                      <h3 className="font-lora text-lg md:text-xl font-semibold uppercase tracking-widest text-h-slate-blue dark:text-h-dusty-blue mb-2">
                          {c.about.story.title[language]}
                      </h3>
                      <div className="space-y-4 font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue max-w-3xl mx-auto">
                          <p><HighlightedText text={c.about.story.p1[language]} /></p>
                          <p><HighlightedText text={c.about.story.p2[language]} /></p>
                      </div>
                  </AnimatedSection>
                  
                  {/* Part 3: Artisans */}
                  <AnimatedSection className="text-center">
                      <h3 className="font-lora text-lg md:text-xl font-semibold uppercase tracking-widest text-h-slate-blue dark:text-h-dusty-blue mb-2">
                          {c.about.artisans.title[language]}
                      </h3>
                      <p className="font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue mb-10 max-w-2xl mx-auto">
                          <HighlightedText text={c.about.artisans.p1[language]} />
                      </p>
                      <div className="flex flex-col md:flex-row gap-12 justify-center items-start">
                          <div className="flex flex-col items-center max-w-sm mx-auto">
                              <img src="https://picsum.photos/seed/rhys/200/200" alt="Rhys" className="w-32 h-32 rounded-full mb-4 shadow-lg border-4 border-h-white dark:border-h-charcoal"/>
                              <h4 className="font-arvo text-2xl font-bold text-h-dark-gray dark:text-h-white">Rhys</h4>
                              <p className="font-raleway text-md text-h-slate-blue dark:text-h-lt-slate-blue mt-2">
                                {c.about.artisans.p2_rhys[language]}
                              </p>
                          </div>
                      </div>
                      <p className="font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue mt-10 max-w-3xl mx-auto">
                          {c.about.artisans.p3[language]}
                      </p>
                  </AnimatedSection>

                  {/* Part 4: Invitation */}
                  <AnimatedSection className="text-center">
                      <h3 className="font-lora text-lg md:text-xl font-semibold uppercase tracking-widest text-h-slate-blue dark:text-h-dusty-blue mb-2">
                          {c.about.invitation.title[language]}
                      </h3>
                      <div className="space-y-4 font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue mb-8 max-w-3xl mx-auto">
                          <p>{c.about.invitation.p1[language]}</p>
                          <p>{c.about.invitation.p2[language]}</p>
                      </div>
                      <Button href="#contact">{c.contact.title[language]}</Button>
                  </AnimatedSection>
              </div>
          </div>
        </ErrorBoundary>

        {/* Services Overview */}
        <ErrorBoundary variant="component">
          <AnimatedSection id="services" className="scroll-mt-20">
            <h2 className="font-arvo text-3xl font-bold text-h-green dark:text-h-sage mb-8 text-center">
              {c.services.title[language]}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {c.services.items.map((service, index) => (
                <Card key={index} className="text-center" delay={`delay-${index * 100}`}>
                  <h3 className="font-arvo text-2xl font-bold text-h-dark-gray dark:text-h-white mb-3">
                    {service.title[language]}
                  </h3>
                  <p className="font-raleway text-h-slate-blue dark:text-h-lt-slate-blue mb-4">
                    {service.description[language]}
                  </p>
                  <a href="#" className="font-open-sans font-semibold text-h-green dark:text-h-sage hover:underline rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black">
                    {c.services.link[language]}
                  </a>
                </Card>
              ))}
            </div>
          </AnimatedSection>
        </ErrorBoundary>

        {/* Portfolio Showcase */}
        <ErrorBoundary variant="component">
          <AnimatedSection id="portfolio" className="bg-h-sage/20 dark:bg-h-charcoal/30 py-16 rounded-lg scroll-mt-20">
            <div className="max-w-5xl mx-auto text-center px-6">
              <h2 className="font-arvo text-3xl font-bold text-h-green dark:text-h-sage mb-8">
                {c.portfolio.title[language]}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                {c.portfolio.items.map((item, index) => (
                  <div key={index} className="bg-h-white dark:bg-h-charcoal p-6 rounded-lg shadow-md">
                     <h3 className="font-arvo text-xl font-bold text-h-dark-gray dark:text-h-white mb-2">
                      {item.title[language]}
                    </h3>
                    <p className="font-raleway text-h-slate-blue dark:text-h-lt-slate-blue">
                      {item.description[language]}
                    </p>
                  </div>
                ))}
              </div>
              <Button>{c.portfolio.cta[language]}</Button>
            </div>
          </AnimatedSection>
        </ErrorBoundary>

        {/* Blog Section */}
        <ErrorBoundary variant="component">
          <AnimatedSection id="blog" className="scroll-mt-20">
            <h2 className="font-arvo text-3xl font-bold text-h-green dark:text-h-sage mb-12 text-center">
              {c.blog.title[language]}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
              {c.blog.items.map((post, index) => (
                <Card 
                  key={index} 
                  className="flex flex-col" 
                  delay={`delay-${index * 100}`}
                >
                  <p className="font-open-sans text-sm text-h-slate-blue dark:text-h-dusty-blue mb-2">{post.date[language]}</p>
                  <h3 className="font-arvo text-xl font-bold text-h-dark-gray dark:text-h-white mb-3 flex-grow">
                    {post.title[language]}
                  </h3>
                  <p className="font-raleway text-h-slate-blue dark:text-h-lt-slate-blue mb-6">
                    {post.excerpt[language]}
                  </p>
                  <a href="#" className="font-open-sans font-semibold text-h-green dark:text-h-sage hover:underline self-start rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-h-green dark:focus:ring-offset-h-near-black">
                    {c.blog.link[language]}
                  </a>
                </Card>
              ))}
            </div>
            <div className="text-center">
              <Button>{c.blog.cta[language]}</Button>
            </div>
          </AnimatedSection>
        </ErrorBoundary>

        {/* Word of the day */}
        <ErrorBoundary variant="component" fallbackMessage="Could not load the Word of the Day.">
          <AnimatedSection className="max-w-md mx-auto">
            <WordOfTheDay />
          </AnimatedSection>
        </ErrorBoundary>
        
        {/* Contact Form */}
        <ErrorBoundary variant="component" fallbackMessage="The contact form is currently unavailable.">
          <AnimatedSection id="contact" className="scroll-mt-20">
            <ContactForm />
          </AnimatedSection>
        </ErrorBoundary>

        {/* Our Promise */}
        <ErrorBoundary variant="component">
          <AnimatedSection className="max-w-4xl mx-auto text-center border-t border-h-lt-teal/30 dark:border-h-slate-gray/30 pt-12">
             <h2 className="font-arvo text-3xl font-bold text-h-green dark:text-h-sage mb-4">
              {c.promise.title[language]}
            </h2>
            <div className="space-y-4 font-raleway text-lg leading-relaxed text-h-slate-blue dark:text-h-lt-slate-blue">
              <p><HighlightedText text={c.promise.p1[language]} /></p>
              <p>{c.promise.p2[language]}</p>
            </div>
          </AnimatedSection>
        </ErrorBoundary>

      </div>
    </div>
  );
};

export default MainContent;