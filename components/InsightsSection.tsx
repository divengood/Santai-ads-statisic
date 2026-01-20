
import React, { useState } from 'react';
import { AdInsights } from '../types';
import { analyzeMarketingData } from '../services/geminiService';
import { BrainCircuit, Sparkles, RefreshCcw } from 'lucide-react';

interface InsightsSectionProps {
  data: AdInsights[];
}

const InsightsSection: React.FC<InsightsSectionProps> = ({ data }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const result = await analyzeMarketingData(data);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <BrainCircuit size={120} />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-indigo-300 font-bold mb-2 tracking-wide uppercase text-xs">
              <Sparkles size={16} />
              <span>AI Performance Auditor</span>
            </div>
            <h3 className="text-2xl font-bold">Smart Insights & Optimization</h3>
            <p className="text-indigo-200 mt-2 max-w-lg">
              Let Gemini analyze your lifetime data across all profiles to find scaling opportunities and efficiency gaps.
            </p>
          </div>
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-white text-indigo-900 font-bold rounded-2xl hover:bg-indigo-50 transition-all disabled:opacity-50"
          >
            {isAnalyzing ? (
              <RefreshCcw className="animate-spin" size={20} />
            ) : (
              <BrainCircuit size={20} />
            )}
            {isAnalyzing ? 'Analyzing Data...' : 'Generate AI Insights'}
          </button>
        </div>

        {analysis ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-in fade-in zoom-in duration-300">
            <div className="prose prose-invert max-w-none prose-sm">
              <div className="whitespace-pre-wrap leading-relaxed text-indigo-50">
                {analysis}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Anomaly Detection', 'Budget Reallocation', 'Creative Auditing'].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-400" />
                <span className="text-sm font-medium text-indigo-100">{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InsightsSection;
