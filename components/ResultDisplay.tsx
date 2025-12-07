import React from 'react';
import { ConversionResult } from '../types';
import { ExternalLink, RefreshCw, TrendingUp } from 'lucide-react';
import { Currency } from '../types';

interface ResultDisplayProps {
  result: ConversionResult | null;
  loading: boolean;
  fromCurrency: Currency;
  toCurrency: Currency;
  onRefresh: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, loading, fromCurrency, toCurrency, onRefresh }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col items-center justify-center min-h-[300px] animate-pulse">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
        <h3 className="text-slate-500 font-medium">Finding the best rates...</h3>
        <p className="text-slate-400 text-sm mt-2">Checking global markets via Google Search</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col items-center justify-center min-h-[300px] text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <TrendingUp className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-slate-800 font-semibold text-lg">Ready to Convert</h3>
        <p className="text-slate-500 mt-2 max-w-xs">
          Enter an amount and select currencies to get real-time exchange rates powered by AI.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="p-8 bg-gradient-to-br from-white to-slate-50">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-slate-500 font-medium text-sm mb-1 uppercase tracking-wide">Exchange Rate</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-slate-900">
                {typeof result.convertedAmount === 'number' 
                  ? result.convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) 
                  : result.convertedAmount}
              </span>
              <span className="text-2xl font-medium text-slate-400">{toCurrency.code}</span>
            </div>
            <p className="text-slate-500 mt-1 text-lg">
              {result.amount.toLocaleString()} {fromCurrency.code} = 
              <span className="font-semibold text-slate-700 mx-1">
                 {typeof result.rate === 'number' ? result.rate.toFixed(4) : result.rate}
              </span> 
              {toCurrency.code}
            </p>
          </div>
          <div className="text-right">
             <button 
                onClick={onRefresh}
                className="p-2 rounded-full hover:bg-slate-200 transition-colors text-slate-500"
                title="Refresh Rate"
             >
                <RefreshCw className="w-5 h-5" />
             </button>
             <div className="text-xs text-slate-400 mt-2">Updated: {result.timestamp}</div>
          </div>
        </div>

        <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100 mb-6">
           <p className="text-blue-800 text-sm leading-relaxed">
             <span className="font-semibold mr-1">AI Insight:</span>
             {result.explanation}
           </p>
        </div>

        {/* Grounding Sources */}
        {result.sources.length > 0 && (
          <div className="border-t border-slate-200 pt-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Sources</p>
            <div className="flex flex-wrap gap-2">
              {result.sources.map((source, idx) => (
                source.web ? (
                  <a 
                    key={idx}
                    href={source.web.uri}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs text-slate-600 hover:text-blue-600 hover:border-blue-300 transition-all shadow-sm"
                  >
                    <span className="truncate max-w-[150px]">{source.web.title}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                ) : null
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
