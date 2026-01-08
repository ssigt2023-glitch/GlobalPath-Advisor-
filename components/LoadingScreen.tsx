
import React, { useState, useEffect } from 'react';

interface Props {
  message: string;
}

const LoadingScreen: React.FC<Props> = ({ message }) => {
  const [dots, setDots] = useState('');
  const [subtext, setSubtext] = useState('Gathering real-time education data...');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);

    const subtextInterval = setInterval(() => {
      const messages = [
        "Analyzing global job market trends...",
        "Identifying relevant scholarships and grants...",
        "Validating entry requirements for 2024-2025...",
        "Matching your profile with ideal university programs...",
        "Calculating estimated living costs and tuition..."
      ];
      setSubtext(messages[Math.floor(Math.random() * messages.length)]);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(subtextInterval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-24 min-h-[60vh]">
      <div className="relative mb-12">
        {/* Animated Gradient Pulse */}
        <div className="absolute inset-[-20px] bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Spinner */}
        <div className="relative w-32 h-32">
          <svg className="w-full h-full animate-spin text-indigo-600" viewBox="0 0 100 100">
            <circle 
              className="opacity-10" 
              cx="50" cy="50" r="45" 
              stroke="currentColor" 
              strokeWidth="4" 
              fill="none" 
            />
            <circle 
              className="opacity-100" 
              cx="50" cy="50" r="45" 
              stroke="currentColor" 
              strokeWidth="4" 
              strokeDasharray="180" 
              strokeLinecap="round" 
              fill="none" 
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="bg-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-200 rotate-12 hover:rotate-0 transition-transform duration-500">
                <i className="fa-solid fa-graduation-cap text-3xl"></i>
             </div>
          </div>
        </div>
      </div>

      <div className="text-center max-w-sm px-4">
        <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
          {message}{dots}
        </h3>
        <p className="text-indigo-600 font-bold text-sm h-6 transition-all duration-500 mb-4">
          {subtext}
        </p>
        <p className="text-slate-400 text-sm leading-relaxed">
          We use high-precision AI to cross-reference your profile with official institutional data sources globally.
        </p>
      </div>
      
      <div className="mt-16 flex items-center gap-6">
         <div className="w-3 h-3 rounded-full bg-slate-200 animate-bounce" style={{ animationDelay: '0ms' }}></div>
         <div className="w-3 h-3 rounded-full bg-indigo-300 animate-bounce" style={{ animationDelay: '150ms' }}></div>
         <div className="w-3 h-3 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
