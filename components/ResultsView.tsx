
import React, { useState } from 'react';
import { AdvisorResponse, CourseCluster, CountryMatch, FundingOption, JobOutcome, SearchSource, InstitutionMatch } from '../types';

interface Props {
  data: AdvisorResponse;
  onReset: () => void;
}

const ResultsView: React.FC<Props> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'roadmap' | 'courses' | 'countries' | 'funding' | 'jobs'>('roadmap');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedInstitution, setSelectedInstitution] = useState<InstitutionMatch | null>(null);
  const [studyMode, setStudyMode] = useState<'on_site' | 'online'>('on_site');

  const toggleStep = (idx: number) => {
    setCompletedSteps(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const progress = Math.round((completedSteps.length / data.nextSteps.length) * 100);

  return (
    <div className="space-y-8 animate-fadeIn pb-20">
      {/* Profile Summary Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">Recommended Path for {data.studentProfile.fullName}</h2>
          <p className="text-slate-500 flex items-center gap-2 mt-1">
            <span className="capitalize font-medium text-indigo-600">Origin: {data.studentProfile.homeCountry}</span>
            <span className="text-slate-300">•</span>
            <span className="capitalize">{data.studentProfile.currentLevel.replace('_', ' ')}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.studentProfile.targetCountries.map(c => (
            <span key={c} className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-semibold border border-indigo-100 uppercase tracking-wider">{c}</span>
          ))}
        </div>
      </div>

      {/* Tabs Navigation */}
      <nav className="flex overflow-x-auto gap-2 p-1 bg-slate-200/50 rounded-2xl no-scrollbar">
        <TabButton active={activeTab === 'roadmap'} onClick={() => setActiveTab('roadmap')} icon="fa-route" label="Roadmap" />
        <TabButton active={activeTab === 'courses'} onClick={() => setActiveTab('courses')} icon="fa-book-open" label="Courses" />
        <TabButton active={activeTab === 'countries'} onClick={() => setActiveTab('countries')} icon="fa-landmark" label="Universities" />
        <TabButton active={activeTab === 'funding'} onClick={() => setActiveTab('funding')} icon="fa-hand-holding-dollar" label="Funding" />
        <TabButton active={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} icon="fa-briefcase" label="Careers" />
      </nav>

      {/* Content Area */}
      <div className="min-h-[400px]">
        {activeTab === 'roadmap' && (
          <div className="space-y-6 animate-slideUp">
            {/* Roadmap Header/Progress */}
            <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="max-w-md">
                  <h3 className="text-2xl font-black mb-2">Your Personal Activation Plan</h3>
                  <p className="text-indigo-100 text-sm">We've synthesized your profile from {data.studentProfile.homeCountry} into 5 actionable steps to reach your target of {data.studentProfile.targetCountries.join(' or ')}.</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-24 h-24 rounded-full border-4 border-white/20 flex items-center justify-center relative">
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle cx="48" cy="48" r="40" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-white/10" />
                      <circle 
                        cx="48" cy="48" r="40" fill="transparent" stroke="currentColor" strokeWidth="8" 
                        strokeDasharray="251.2" 
                        strokeDashoffset={251.2 - (251.2 * progress) / 100} 
                        strokeLinecap="round" 
                        className="text-white transition-all duration-700" 
                      />
                    </svg>
                    <span className="text-xl font-black">{progress}%</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-200">Execution Status</span>
                </div>
              </div>
              <i className="fa-solid fa-rocket absolute -bottom-4 -right-4 text-white/10 text-9xl"></i>
            </div>

            {/* The Checklist */}
            <div className="grid grid-cols-1 gap-4">
              {data.nextSteps.map((step, idx) => (
                <button 
                  key={idx} 
                  onClick={() => toggleStep(idx)}
                  className={`flex items-start gap-6 p-6 rounded-2xl border transition-all text-left group ${
                    completedSteps.includes(idx) 
                      ? 'bg-emerald-50 border-emerald-200' 
                      : 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-md'
                  }`}
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-black transition-colors ${
                    completedSteps.includes(idx) ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600'
                  }`}>
                    {completedSteps.includes(idx) ? <i className="fa-solid fa-check"></i> : idx + 1}
                  </div>
                  <div className="pt-1 flex-1">
                    <p className={`font-bold transition-all ${completedSteps.includes(idx) ? 'text-emerald-800 line-through opacity-60' : 'text-slate-800'}`}>
                      {step}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 uppercase font-black tracking-widest">
                      {completedSteps.includes(idx) ? 'Task Completed' : 'Pending Action'}
                    </p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    completedSteps.includes(idx) ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-200'
                  }`}>
                    <i className="fa-solid fa-check text-[10px]"></i>
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Strategy Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <i className="fa-solid fa-lightbulb text-indigo-500 mb-3 block text-xl"></i>
                <h4 className="font-bold text-indigo-900 text-sm mb-1">Top Recommendation</h4>
                <p className="text-xs text-indigo-700 leading-relaxed">Based on your {data.studentProfile.stream} background, we recommend prioritizing <strong>{data.courseClusters[0]?.programs[0]?.name}</strong> in {data.countryMatches[0]?.country}.</p>
              </div>
              <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <i className="fa-solid fa-shield-heart text-emerald-500 mb-3 block text-xl"></i>
                <h4 className="font-bold text-emerald-900 text-sm mb-1">Financial Tip</h4>
                <p className="text-xs text-emerald-700 leading-relaxed">Focus on the <strong>{data.fundingOptions[0]?.name}</strong> first as it matches your origin country eligibility perfectly.</p>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                <i className="fa-solid fa-chart-line text-amber-500 mb-3 block text-xl"></i>
                <h4 className="font-bold text-amber-900 text-sm mb-1">Career Goal</h4>
                <p className="text-xs text-amber-700 leading-relaxed">You're aiming for high-demand roles like {data.jobOutcomes[0]?.entryLevelJobTitles[0]}. Start building your LinkedIn profile early.</p>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'courses' && <CoursesContent clusters={data.courseClusters} />}
        {activeTab === 'countries' && <CountriesContent matches={data.countryMatches} onSelect={setSelectedInstitution} />}
        {activeTab === 'funding' && <FundingContent options={data.fundingOptions} />}
        {activeTab === 'jobs' && <JobsContent outcomes={data.jobOutcomes} />}
      </div>

      {/* Detail Modal for Institution Selection */}
      {selectedInstitution && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-slate-100 relative">
            <button 
              onClick={() => setSelectedInstitution(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-rose-50 hover:text-rose-500 transition-colors z-10"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-12">
                {/* Left: Info Header */}
                <div className="md:w-1/3 space-y-8">
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-3xl shadow-xl">
                      <i className="fa-solid fa-university"></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 leading-tight">{selectedInstitution.institutionName}</h3>
                      <p className="text-indigo-600 font-bold">{selectedInstitution.programName}</p>
                      <p className="text-sm text-slate-400 mt-2"><i className="fa-solid fa-location-dot mr-1 text-rose-500"></i> {selectedInstitution.city}, {selectedInstitution.country}</p>
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                       <i className="fa-solid fa-toggle-on text-indigo-500"></i>
                       <p className="text-xs font-black uppercase text-slate-400 tracking-widest">How will you study?</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={() => setStudyMode('on_site')}
                        className={`px-4 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-between group ${studyMode === 'on_site' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-100'}`}
                      >
                        <span className="flex items-center gap-2">
                           <i className={`fa-solid fa-building ${studyMode === 'on_site' ? 'text-indigo-200' : 'text-slate-400'}`}></i>
                           On-site / Campus
                        </span>
                        {studyMode === 'on_site' && <i className="fa-solid fa-circle-check"></i>}
                      </button>
                      {selectedInstitution.hasOnlineOption && (
                        <button 
                          onClick={() => setStudyMode('online')}
                          className={`px-4 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-between group ${studyMode === 'online' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-100'}`}
                        >
                           <span className="flex items-center gap-2">
                             <i className={`fa-solid fa-wifi ${studyMode === 'online' ? 'text-indigo-200' : 'text-slate-400'}`}></i>
                             Online / Remote
                           </span>
                          {studyMode === 'online' && <i className="fa-solid fa-circle-check"></i>}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Dynamic Details */}
                <div className="md:w-2/3 space-y-10">
                  {studyMode === 'on_site' ? (
                    <>
                      <section className="space-y-4">
                        <h4 className="text-lg font-black text-slate-900 flex items-center gap-3">
                          <i className="fa-solid fa-bed text-indigo-500"></i> Hostels & Stay Suggestions
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedInstitution.accommodationOptions.map((acc, ai) => (
                            <div key={ai} className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:border-indigo-100 transition-colors">
                              <span className="text-[10px] font-black uppercase text-indigo-400 mb-1 block">{acc.type}</span>
                              <p className="font-bold text-slate-800">{acc.name}</p>
                              <p className="text-sm font-black text-emerald-600 mt-2">{acc.approxCost} <span className="text-[10px] text-slate-400">/ mo</span></p>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section className="space-y-4">
                        <h4 className="text-lg font-black text-slate-900 flex items-center gap-3">
                          <i className="fa-solid fa-cloud-sun text-amber-500"></i> Surrounding Atmosphere
                        </h4>
                        <div className="p-6 bg-amber-50/30 rounded-3xl border border-amber-100 italic text-slate-700 leading-relaxed text-sm shadow-inner">
                          "{selectedInstitution.surroundingAtmosphere}"
                        </div>
                      </section>

                      <section className="space-y-4">
                        <h4 className="text-lg font-black text-slate-900 flex items-center gap-3">
                          <i className="fa-solid fa-briefcase text-emerald-500"></i> Part-Time Work Opportunities
                        </h4>
                        <div className="bg-emerald-50/20 p-6 rounded-3xl border border-emerald-100">
                          <div className="flex items-center justify-between mb-4">
                             <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider">Common Roles for Students</p>
                             <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-[10px] font-black">Currency: {selectedInstitution.localCurrency}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {selectedInstitution.specificPartTimeJobs.map(job => (
                              <span key={job} className="bg-white px-3 py-2 rounded-xl border border-emerald-100 text-xs font-bold text-slate-700 shadow-sm flex items-center gap-2">
                                 <i className="fa-solid fa-check-circle text-emerald-400 text-[10px]"></i>
                                 {job}
                              </span>
                            ))}
                          </div>
                          <p className="text-[10px] text-slate-400 mt-4 leading-relaxed italic">
                             * Availability may depend on local visa regulations and term-time limits.
                          </p>
                        </div>
                      </section>
                    </>
                  ) : (
                    <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-fadeIn">
                      <div className="w-24 h-24 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-4xl shadow-inner">
                        <i className="fa-solid fa-laptop-house"></i>
                      </div>
                      <div className="max-w-md">
                        <h4 className="text-xl font-black text-slate-900 mb-2">Remote Advantage</h4>
                        <p className="text-slate-500 text-sm leading-relaxed">Study from {data.studentProfile.homeCountry} with zero relocation costs. You can access world-class education from {selectedInstitution.institutionName} without leaving home.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                         <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                            <p className="text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Savings</p>
                            <p className="text-xl font-black text-emerald-600">Low Cost</p>
                            <p className="text-[10px] text-slate-400">Relocation & Rent</p>
                         </div>
                         <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                            <p className="text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Flexibility</p>
                            <p className="text-xl font-black text-indigo-600">High</p>
                            <p className="text-[10px] text-slate-400">Balance Work/Life</p>
                         </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sources Grounding (Mandatory) */}
      {data.sources && data.sources.length > 0 && (
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <i className="fa-solid fa-magnifying-glass"></i> Verified Research Sources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.sources.map((source, idx) => (
              <a 
                key={idx} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 transition-all group"
              >
                <i className="fa-solid fa-link text-slate-400 group-hover:text-indigo-500 text-xs"></i>
                <span className="text-xs font-medium text-slate-600 group-hover:text-indigo-700 truncate">{source.title || source.uri}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const TabButton: React.FC<{ active: boolean, onClick: () => void, icon: string, label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex-1 min-w-[110px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all font-medium whitespace-nowrap ${
      active ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:bg-white/50 hover:text-indigo-500'
    }`}
  >
    <i className={`fa-solid ${icon}`}></i>
    {label}
  </button>
);

const CoursesContent: React.FC<{ clusters: CourseCluster[] }> = ({ clusters }) => (
  <div className="grid grid-cols-1 gap-6 animate-slideUp">
    {clusters.map((cluster, i) => (
      <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all">
        <div className="bg-indigo-50/50 px-6 py-4 border-b border-indigo-100/50 flex flex-wrap gap-4 justify-between items-center">
          <h4 className="font-bold text-indigo-900 text-lg flex items-center gap-2">
            <i className="fa-solid fa-layer-group text-indigo-400"></i>
            {cluster.clusterName}
          </h4>
          <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-1 rounded uppercase tracking-widest">{cluster.field}</span>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {cluster.programs.map((prog, pi) => (
            <div key={pi} className="p-4 border border-slate-100 rounded-2xl bg-slate-50/30 hover:bg-white hover:border-indigo-100 hover:shadow-sm transition-all group">
              <div className="flex justify-between items-start mb-2">
                <h5 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{prog.name}</h5>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter ${
                  prog.difficulty === 'hard' ? 'bg-red-100 text-red-600' : 
                  prog.difficulty === 'medium' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  {prog.difficulty}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mb-2 uppercase font-bold tracking-wider">{prog.level}</p>
              <p className="text-sm text-slate-600 italic mb-4">"Best suited for {prog.idealStudent}"</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                  <i className="fa-solid fa-arrow-trend-up text-emerald-500"></i>
                  Demand: <span className="text-slate-900 capitalize font-bold">{prog.futureDemand.replace('_', ' ')}</span>
                </span>
              </div>
              <div className="mt-4 p-3 bg-white rounded-xl border border-slate-100 text-xs text-slate-500 leading-relaxed shadow-inner">
                {prog.notes}
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const CountriesContent: React.FC<{ matches: CountryMatch[], onSelect: (inst: InstitutionMatch) => void }> = ({ matches, onSelect }) => (
  <div className="space-y-12 animate-slideUp">
    <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-center gap-4 text-indigo-700 shadow-sm mb-4">
      <i className="fa-solid fa-circle-info text-xl"></i>
      <p className="text-sm font-medium">Click on a university card to explore local housing, atmosphere, and study modes.</p>
    </div>
    {matches.map((match, mi) => (
      <div key={mi} className="relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sticky top-[4.5rem] bg-slate-50 py-2 z-10">
          <h4 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl shadow-lg">{match.country.charAt(0)}</span>
            {match.country}
          </h4>
          <div className="bg-white px-4 py-2 rounded-2xl border border-slate-200 flex items-center gap-3 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Match Strength</span>
            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full" style={{ width: `${match.overallFitScore}%` }}></div>
            </div>
            <span className="text-sm font-black text-indigo-600">{match.overallFitScore}%</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {match.institutions.map((inst, ii) => (
            <button 
              key={ii} 
              onClick={() => onSelect(inst)}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col group text-left w-full"
            >
              <h5 className="font-bold text-slate-900 leading-tight mb-1 group-hover:text-indigo-600 transition-colors text-lg">{inst.institutionName}</h5>
              <p className="text-xs text-slate-400 mb-6 flex items-center gap-1.5 font-medium uppercase tracking-wider">
                <i className="fa-solid fa-location-dot text-rose-500"></i> {inst.city}, {inst.country}
              </p>
              
              <div className="space-y-4 mb-6 flex-1">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-indigo-50/30 transition-colors">
                  <p className="text-[9px] text-slate-400 font-black uppercase mb-1.5 tracking-widest">Featured Program</p>
                  <p className="text-sm font-bold text-slate-800">{inst.programName}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border border-slate-100 p-3 rounded-2xl shadow-sm">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Entry Score</p>
                    <p className="text-sm font-black text-indigo-600">{inst.requiredMarksPercentage ? `${inst.requiredMarksPercentage}%` : 'Flexible'}</p>
                  </div>
                  <div className="bg-white border border-slate-100 p-3 rounded-2xl shadow-sm">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Tuition (Est.)</p>
                    <p className="text-sm font-black text-slate-800">{inst.annualTuitionFee?.toLocaleString()} {inst.currencyCode}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Entry Exams</p>
                  <div className="flex flex-wrap gap-1.5">
                    {inst.requiredExams.map(e => (
                      <span key={e} className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-indigo-100">{e}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-indigo-500">
                <span>Explore Local Housing & Jobs</span>
                <i className="fa-solid fa-arrow-right"></i>
              </div>
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const FundingContent: React.FC<{ options: FundingOption[] }> = ({ options }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 animate-slideUp">
    {options.map((opt, i) => (
      <div key={i} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 flex flex-col hover:border-emerald-200 hover:shadow-lg transition-all group">
        <div className="flex items-start justify-between mb-6">
          <div className="space-y-2">
            <span className={`text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest ${
              opt.providerType === 'government' ? 'bg-blue-100 text-blue-600' : 
              opt.providerType === 'university' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'
            }`}>
              {opt.providerType}
            </span>
            <h4 className="font-bold text-slate-900 text-xl leading-tight group-hover:text-emerald-600 transition-colors">{opt.name}</h4>
            <p className="text-xs text-slate-400 font-medium flex items-center gap-1.5 uppercase">
              <i className="fa-solid fa-flag-checkered text-slate-300"></i> {opt.providerCountry}
            </p>
          </div>
          <div className="bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-600 text-2xl shadow-inner group-hover:bg-emerald-100 transition-colors">
            <i className="fa-solid fa-sack-dollar"></i>
          </div>
        </div>

        <div className="space-y-6 flex-1">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3">Award Benefits</p>
            <div className="flex flex-wrap gap-2">
              {opt.benefitType.map(b => (
                <span key={b} className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl text-[10px] font-black border border-emerald-100/50 uppercase tracking-tighter shadow-sm">{b.replace('_', ' ')}</span>
              ))}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-slate-50 to-white p-5 rounded-2xl border border-slate-100 shadow-sm">
             <div className="flex justify-between items-center">
                <p className="text-xs text-slate-400 font-bold uppercase">Funding Amount</p>
                <p className="text-xl font-black text-slate-900">
                  {opt.maxAmount ? `${opt.maxAmount.toLocaleString()} ${opt.currencyCode}` : 'Varies'}
                </p>
             </div>
          </div>

          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">Who is Eligible?</p>
            <p className="text-sm text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100 italic">
              {opt.eligibilitySummary}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
          <p className="font-black text-slate-800 mb-2 uppercase tracking-widest text-[10px]">Application Guide</p>
          {opt.applicationNotes}
        </div>
      </div>
    ))}
  </div>
);

const JobsContent: React.FC<{ outcomes: JobOutcome[] }> = ({ outcomes }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slideUp">
    {outcomes.map((outcome, i) => (
      <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm flex flex-col hover:shadow-xl transition-all group">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30 group-hover:bg-white transition-colors">
          <div className="flex justify-between items-start mb-4">
            <h4 className="font-black text-slate-900 text-2xl group-hover:text-indigo-600 transition-colors leading-tight">{outcome.field}</h4>
            <span className="text-[10px] font-black bg-slate-900 text-white px-3 py-1 rounded-lg uppercase tracking-widest shadow-lg">{outcome.country}</span>
          </div>
          <div className="flex items-center gap-3">
             <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest ${
                outcome.salaryInfo.demandLevel === 'very_high' ? 'bg-emerald-100 text-emerald-700' : 
                outcome.salaryInfo.demandLevel === 'high' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'
             }`}>
                {outcome.salaryInfo.demandLevel.replace('_', ' ')} Demand
             </span>
             <p className="text-xs text-slate-400 font-medium">Global Market Outlook</p>
          </div>
        </div>

        <div className="p-8 space-y-8 flex-1">
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-6">Annual Salary Outlook ({outcome.salaryInfo.currencyCode})</p>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs mb-2 font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Early Career Entry</span>
                  <span className="text-slate-900">
                    {outcome.salaryInfo.entryLevelSalaryMin?.toLocaleString()} - {outcome.salaryInfo.entryLevelSalaryMax?.toLocaleString()}
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner p-0.5">
                  <div className="h-full bg-gradient-to-r from-indigo-300 to-indigo-500 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-2 font-bold uppercase tracking-tight">
                  <span className="text-slate-500">Mid-Career Professional</span>
                  <span className="text-slate-900">
                    {outcome.salaryInfo.midCareerSalaryMin?.toLocaleString()} - {outcome.salaryInfo.midCareerSalaryMax?.toLocaleString()}
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner p-0.5">
                  <div className="h-full bg-gradient-to-r from-violet-400 to-violet-600 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Entry Roles</p>
              <div className="flex flex-wrap gap-1.5">
                {outcome.entryLevelJobTitles.map(t => (
                  <span key={t} className="bg-slate-50 text-slate-700 px-2.5 py-1.5 rounded-xl text-[10px] font-bold border border-slate-100 shadow-sm">{t}</span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Major Sectors</p>
              <div className="flex flex-wrap gap-1.5">
                {outcome.industries.map(ind => (
                  <span key={ind} className="bg-indigo-50/50 text-indigo-700 px-2.5 py-1.5 rounded-xl text-[10px] font-bold border border-indigo-100 shadow-sm">{ind}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-slate-900 text-white mt-auto relative overflow-hidden group-hover:bg-indigo-950 transition-colors">
          <div className="relative z-10">
            <p className="text-[10px] text-indigo-300 font-black uppercase tracking-widest mb-2">Global Portability Note</p>
            <p className="text-sm leading-relaxed text-indigo-50 font-medium italic">"{outcome.portabilityNote}"</p>
          </div>
          <i className="fa-solid fa-globe absolute bottom-[-20px] right-[-20px] text-white/5 text-8xl"></i>
        </div>
      </div>
    ))}
  </div>
);

export default ResultsView;
