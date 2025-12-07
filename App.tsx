import React from 'react';
import SmartConverter from './components/SmartConverter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-blue-50 to-transparent pointer-events-none" />
      
      {/* Navbar placeholder for aesthetic */}
      <nav className="relative z-10 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
         <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">L</div>
             <span className="font-bold text-slate-800 text-lg tracking-tight">Lumina</span>
         </div>
         <div className="flex items-center gap-4">
             <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Market News</a>
             <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">API</a>
             <button className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                 Sign In
             </button>
         </div>
      </nav>

      <main className="relative z-10">
        <SmartConverter />
      </main>

      <footer className="relative z-10 py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Lumina Financial. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
