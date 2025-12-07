import React, { useState, useEffect } from 'react';
import { ArrowRightLeft, Sparkles, Search, ChevronDown } from 'lucide-react';
import { POPULAR_CURRENCIES } from '../constants';
import { Currency } from '../types';
import { convertCurrency, interpretSmartQuery } from '../services/geminiService';
import ResultDisplay from './ResultDisplay';
import HistoryChart from './HistoryChart';

const SmartConverter: React.FC = () => {
  const [amount, setAmount] = useState<number>(1);
  const [fromCurrency, setFromCurrency] = useState<Currency>(POPULAR_CURRENCIES[0]); // USD
  const [toCurrency, setToCurrency] = useState<Currency>(POPULAR_CURRENCIES[1]); // EUR
  
  const [smartQuery, setSmartQuery] = useState('');
  const [mode, setMode] = useState<'standard' | 'smart'>('standard');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConvert = async () => {
    setLoading(true);
    setError(null);
    try {
      let finalAmount = amount;
      let finalFrom = fromCurrency.code;
      let finalTo = toCurrency.code;

      if (mode === 'smart') {
        const interpreted = await interpretSmartQuery(smartQuery);
        if (interpreted) {
          finalAmount = interpreted.amount;
          finalFrom = interpreted.from;
          finalTo = interpreted.to;
          
          // Update UI state to match interpreted query
          setAmount(finalAmount);
          const fromCurr = POPULAR_CURRENCIES.find(c => c.code === finalFrom) || { code: finalFrom, name: finalFrom, flag: '🌐', symbol: finalFrom };
          const toCurr = POPULAR_CURRENCIES.find(c => c.code === finalTo) || { code: finalTo, name: finalTo, flag: '🌐', symbol: finalTo };
          setFromCurrency(fromCurr);
          setToCurrency(toCurr);
        } else {
            throw new Error("Could not understand the query. Please try standard mode.");
        }
      }

      const res = await convertCurrency(finalAmount, finalFrom, finalTo);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
          Lumina <span className="text-blue-600">Currency</span>
        </h1>
        <p className="text-slate-500 text-lg">Real-time conversions powered by Google Gemini</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
            {/* Mode Tabs */}
            <div className="flex border-b border-slate-100">
              <button
                onClick={() => setMode('standard')}
                className={`flex-1 py-4 text-sm font-medium transition-colors ${
                  mode === 'standard' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'bg-slate-50 text-slate-500 hover:text-slate-700'
                }`}
              >
                Standard
              </button>
              <button
                onClick={() => setMode('smart')}
                className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                  mode === 'smart' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'bg-slate-50 text-slate-500 hover:text-slate-700'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                AI Smart Input
              </button>
            </div>

            <div className="p-6">
              {mode === 'standard' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                        {fromCurrency.symbol}
                      </span>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-900 font-semibold text-lg transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-[1fr,auto,1fr] gap-2 items-end">
                    <div className="relative">
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">From</label>
                      <div className="relative">
                        <select
                          value={fromCurrency.code}
                          onChange={(e) => {
                             const c = POPULAR_CURRENCIES.find(curr => curr.code === e.target.value);
                             if (c) setFromCurrency(c);
                          }}
                          className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-900 font-medium rounded-xl py-3 pl-4 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none cursor-pointer"
                        >
                          {POPULAR_CURRENCIES.map((c) => (
                            <option key={c.code} value={c.code}>
                               {c.code} - {c.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    <button 
                        onClick={swapCurrencies}
                        className="p-3 mb-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors"
                    >
                        <ArrowRightLeft className="w-5 h-5" />
                    </button>

                    <div className="relative">
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">To</label>
                       <div className="relative">
                        <select
                          value={toCurrency.code}
                          onChange={(e) => {
                             const c = POPULAR_CURRENCIES.find(curr => curr.code === e.target.value);
                             if (c) setToCurrency(c);
                          }}
                          className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-900 font-medium rounded-xl py-3 pl-4 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none cursor-pointer"
                        >
                          {POPULAR_CURRENCIES.map((c) => (
                            <option key={c.code} value={c.code}>
                               {c.code} - {c.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Ask anything</label>
                  <div className="relative">
                    <textarea
                      value={smartQuery}
                      onChange={(e) => setSmartQuery(e.target.value)}
                      placeholder="e.g., 'Convert 500 USD to JPY' or 'How many Euros is 100 dollars?'"
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-900 min-h-[160px] resize-none"
                    />
                    <Sparkles className="absolute right-4 bottom-4 text-blue-400 w-5 h-5" />
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                  {error}
                </div>
              )}

              <button
                onClick={handleConvert}
                disabled={loading || (mode === 'smart' && !smartQuery)}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-blue-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                    'Converting...'
                ) : (
                    <>
                    {mode === 'smart' ? <Sparkles className="w-5 h-5" /> : <Search className="w-5 h-5" />}
                    {mode === 'smart' ? 'Interpret & Convert' : 'Convert Now'}
                    </>
                )}
              </button>
            </div>
          </div>
          
           {/* Info Card */}
           <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-xl shadow-blue-200">
               <h3 className="font-semibold text-lg mb-2">Did you know?</h3>
               <p className="text-blue-100 text-sm leading-relaxed">
                   Exchange rates fluctuate constantly based on global economic events. Lumina uses Google Search grounding to find the very latest rates available on the web right now.
               </p>
           </div>
        </div>

        {/* Result Section */}
        <div className="lg:col-span-7 space-y-6">
            <ResultDisplay 
                result={result} 
                loading={loading}
                fromCurrency={fromCurrency}
                toCurrency={toCurrency}
                onRefresh={handleConvert}
            />
            
            {result && (
                <HistoryChart 
                    fromCode={fromCurrency.code} 
                    toCode={toCurrency.code} 
                />
            )}
        </div>
      </div>
    </div>
  );
};

export default SmartConverter;
