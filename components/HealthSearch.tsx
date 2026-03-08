
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Search, ExternalLink, Globe, Loader2, BookOpen } from 'lucide-react';

export const HealthSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<{ text: string, sources: any[] } | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!query.trim() || isSearching) return;

    setIsSearching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: query,
        config: {
          tools: [{ googleSearch: {} }],
        }
      });

      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      
      setResult({
        text: response.text || "No information found.",
        sources: sources
      });
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-900">Verified Intelligence</h2>
        <p className="text-slate-500 max-w-xl mx-auto">
          Access verified medical journals, clinical studies, and recent health news through AI-powered search grounding.
        </p>
        
        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="e.g., Latest breakthroughs in longevity science..."
            className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-28 py-5 text-lg shadow-xl shadow-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
          <button
            onClick={handleSearch}
            disabled={isSearching}
            className="absolute right-3 top-3 bottom-3 bg-blue-600 text-white px-6 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all flex items-center gap-2"
          >
            {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Search'}
          </button>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 text-blue-600 font-bold mb-4 uppercase tracking-wider text-xs">
                <Globe className="w-4 h-4" />
                Synthesis Result
              </div>
              <div className="prose prose-slate max-w-none">
                {result.text.split('\n').map((para, i) => (
                  <p key={i} className="text-slate-700 leading-relaxed mb-4">{para}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-4">
              <div className="flex items-center gap-2 text-slate-800 font-bold mb-6">
                <BookOpen className="w-5 h-5" />
                Verified Sources
              </div>
              <div className="space-y-4">
                {result.sources.length > 0 ? (
                  result.sources.map((source: any, i: number) => (
                    <a 
                      key={i} 
                      href={source.web?.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all group"
                    >
                      <h4 className="text-sm font-bold text-slate-800 line-clamp-2 group-hover:text-blue-700">{source.web?.title || 'External Publication'}</h4>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[10px] text-slate-400 font-mono truncate max-w-[150px]">{new URL(source.web?.uri).hostname}</span>
                        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-blue-500" />
                      </div>
                    </a>
                  ))
                ) : (
                  <p className="text-sm text-slate-400 italic">No specific source links extracted.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
