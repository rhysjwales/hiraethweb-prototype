import React from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { useLanguage } from '../hooks/useLanguage';
import { CONTENT } from '../constants';
import { GeminiAnalysisResult } from '../types';
import Button from './Button';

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

export default ContactForm;
