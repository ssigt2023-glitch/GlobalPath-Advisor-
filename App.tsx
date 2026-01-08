
import React, { useState } from 'react';
import { StudentProfile, AdvisorResponse } from './types';
import ProfileForm from './components/ProfileForm';
import ResultsView from './components/ResultsView';
import LoadingScreen from './components/LoadingScreen';
import { generateAdvisorPlan } from './geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'results'>('form');
  const [loadingMessage, setLoadingMessage] = useState('Initializing Advisor...');
  const [results, setResults] = useState<AdvisorResponse | null>(null);

  const handleFormSubmit = async (profile: StudentProfile) => {
    setStep('loading');
    try {
      setLoadingMessage('Analyzing your profile...');
      // Small simulated delay for better UX flow
      await new Promise(r => setTimeout(r, 800));
      
      setLoadingMessage('Scanning global university data...');
      const response = await generateAdvisorPlan(profile);
      
      setResults(response);
      setStep('results');
    } catch (error) {
      console.error(error);
      alert('We encountered an error processing your request. Please check your internet connection and try again.');
      setStep('form');
    }
  };

  const handleReset = () => {
    setResults(null);
    setStep('form');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg">
              <i className="fa-solid fa-graduation-cap text-xl"></i>
            </div>
            <h1 className="text-xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              GlobalPath Advisor
            </h1>
          </div>
          {step === 'results' ? (
            <button 
              onClick={handleReset}
              className="text-sm font-bold text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-xl transition-colors"
            >
              <i className="fa-solid fa-rotate-left mr-2"></i> Start New Search
            </button>
          ) : (
             <div className="hidden md:flex items-center gap-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                <span className="flex items-center gap-1"><i className="fa-solid fa-circle text-[6px] text-emerald-500"></i> Global Reach</span>
                <span className="flex items-center gap-1"><i className="fa-solid fa-circle text-[6px] text-indigo-500"></i> AI Powered</span>
             </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12 flex-1 w-full">
        {step === 'form' && (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                Worldwide Career Guidance
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Your Future, Without Borders.</h2>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
                No matter where you're starting from, we help you find the best education and career outcomes. Our AI scans global markets to match your unique profile.
              </p>
            </div>
            <ProfileForm onSubmit={handleFormSubmit} />
            
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
               <div className="space-y-3">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto text-indigo-500">
                     <i className="fa-solid fa-globe text-xl"></i>
                  </div>
                  <h4 className="font-bold text-slate-800">Every Country Included</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">From major hubs to emerging markets, we advise students from all nationalities.</p>
               </div>
               <div className="space-y-3">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto text-emerald-500">
                     <i className="fa-solid fa-coins text-xl"></i>
                  </div>
                  <h4 className="font-bold text-slate-800">Verified Scholarships</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">We identify funding specifically available to your region and home country.</p>
               </div>
               <div className="space-y-3">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto text-amber-500">
                     <i className="fa-solid fa-briefcase text-xl"></i>
                  </div>
                  <h4 className="font-bold text-slate-800">Job Outcome Data</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Realistic salary projections based on actual demand in your target destinations.</p>
               </div>
            </div>
          </div>
        )}

        {step === 'loading' && (
          <LoadingScreen message={loadingMessage} />
        )}

        {step === 'results' && results && (
          <ResultsView data={results} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 grayscale opacity-50">
            <i className="fa-solid fa-graduation-cap text-slate-600"></i>
            <span className="font-black text-slate-600 tracking-tighter">GlobalPath</span>
          </div>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            &copy; 2024 GlobalPath Advisor. Inclusive Career Intelligence for the next generation.
          </p>
          <div className="flex gap-4 text-slate-400">
            <i className="fa-brands fa-linkedin-in hover:text-indigo-500 cursor-pointer"></i>
            <i className="fa-brands fa-twitter hover:text-indigo-500 cursor-pointer"></i>
            <i className="fa-brands fa-instagram hover:text-indigo-500 cursor-pointer"></i>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
