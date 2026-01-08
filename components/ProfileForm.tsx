
import React, { useState, useEffect } from 'react';
import { StudentProfile, GuidanceAdvice } from '../types';
import { getFormGuidance } from '../geminiService';

interface Props {
  onSubmit: (profile: StudentProfile) => void;
}

const ProfileForm: React.FC<Props> = ({ onSubmit }) => {
  const [profile, setProfile] = useState<Partial<StudentProfile>>({
    fullName: '',
    currentLevel: 'after_12th',
    stream: 'science',
    homeCountry: '',
    targetCountries: [],
    interests: [],
    currencyCode: 'USD',
  });

  const [interestInput, setInterestInput] = useState('');
  const [countryInput, setCountryInput] = useState('');
  const [advice, setAdvice] = useState<GuidanceAdvice | null>(null);
  const [isGuidanceLoading, setIsGuidanceLoading] = useState(false);

  // Fetch AI guidance when key profile parameters change
  useEffect(() => {
    const fetchGuidance = async () => {
      if (!profile.homeCountry && !profile.stream && !profile.currentLevel) return;
      
      setIsGuidanceLoading(true);
      try {
        const guidance = await getFormGuidance(profile);
        setAdvice(guidance);
      } catch (error) {
        console.error("Guidance failed", error);
      } finally {
        setIsGuidanceLoading(false);
      }
    };

    const timer = setTimeout(fetchGuidance, 1500); // Debounce
    return () => clearTimeout(timer);
  }, [profile.homeCountry, profile.stream, profile.currentLevel]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setProfile(prev => ({ ...prev, [name]: checked }));
    } else {
      setProfile(prev => ({ ...prev, [name]: value }));
    }
  };

  const addInterest = (val: string) => {
    const interest = val || interestInput;
    if (interest && !profile.interests?.includes(interest)) {
      setProfile(prev => ({ ...prev, interests: [...(prev.interests || []), interest] }));
      setInterestInput('');
    }
  };

  const addCountry = (val: string) => {
    const country = val || countryInput;
    if (country && !profile.targetCountries?.includes(country)) {
      setProfile(prev => ({ ...prev, targetCountries: [...(prev.targetCountries || []), country] }));
      setCountryInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.fullName || !profile.homeCountry) {
      alert('Please provide your name and country of origin.');
      return;
    }
    onSubmit(profile as StudentProfile);
  };

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Form Section */}
      <form onSubmit={handleSubmit} className="lg:col-span-3 bg-white rounded-2xl shadow-xl p-8 border border-slate-100 space-y-8 h-fit">
        {/* Basic Info */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <i className="fa-solid fa-user-globe text-indigo-500"></i> Basic Information
            </h3>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Profile</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
              <input 
                type="text" name="fullName" required value={profile.fullName} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="e.g. Aysha Shawana"
              />
            </div>
            <div className="lg:col-span-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">Country of Origin *</label>
              <input 
                type="text" name="homeCountry" required value={profile.homeCountry} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="e.g. Kenya, Brazil, Japan"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">Education Level</label>
              <select 
                name="currentLevel" value={profile.currentLevel} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="after_10th">After 10th (Secondary)</option>
                <option value="after_12th">After 12th (Senior Secondary)</option>
                <option value="after_graduation">After Graduation (Bachelor's)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Academic Record */}
        <section>
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <i className="fa-solid fa-book-bookmark text-indigo-500"></i> Academic Background
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Stream / Field</label>
              <select 
                name="stream" value={profile.stream} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="science">Science / STEM</option>
                <option value="commerce">Business / Commerce</option>
                <option value="arts">Humanities / Arts</option>
                <option value="vocational">Vocational / Technical</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Latest Grades (%)</label>
              <input 
                type="number" name="marksPercentage" value={profile.marksPercentage} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. 88"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Board / Institution</label>
              <input 
                type="text" name="boardOrUniversity" value={profile.boardOrUniversity} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. National Board / Local Uni"
              />
            </div>
          </div>
        </section>

        {/* Preferences & Goals */}
        <section>
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <i className="fa-solid fa-plane-up text-indigo-500"></i> Ambitions & Destinations
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Study Level</label>
              <select 
                name="preferredStudyLevel" value={profile.preferredStudyLevel} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="diploma">Professional Diploma</option>
                <option value="bachelor">Bachelor's Degree</option>
                <option value="master">Master's / Postgrad</option>
                <option value="phd">Doctorate / PhD</option>
                <option value="certificate">Short Certification</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Where would you like to study?</label>
              <div className="flex gap-2 mb-2">
                <input 
                  type="text" value={countryInput} onChange={(e) => setCountryInput(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Germany, Canada, Australia"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCountry(''))}
                />
                <button type="button" onClick={() => addCountry('')} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 font-medium transition-colors">Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.targetCountries?.length === 0 && <span className="text-xs text-slate-400 italic">No countries added yet (Optional)</span>}
                {profile.targetCountries?.map(c => (
                  <span key={c} className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-sm flex items-center gap-2 border border-indigo-100 font-medium">
                    {c}
                    <button type="button" className="hover:text-rose-500" onClick={() => setProfile(p => ({ ...p, targetCountries: p.targetCountries?.filter(x => x !== c) }))}>&times;</button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Personal Interests / Career Goals</label>
              <div className="flex gap-2 mb-2">
                <input 
                  type="text" value={interestInput} onChange={(e) => setInterestInput(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. AI Ethics, Sustainable Design, Fintech"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest(''))}
                />
                <button type="button" onClick={() => addInterest('')} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 font-medium transition-colors">Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.interests?.length === 0 && <span className="text-xs text-slate-400 italic">No interests added yet</span>}
                {profile.interests?.map(i => (
                  <span key={i} className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-sm flex items-center gap-2 border border-emerald-100 font-medium">
                    {i}
                    <button type="button" className="hover:text-rose-500" onClick={() => setProfile(p => ({ ...p, interests: p.interests?.filter(x => x !== i) }))}>&times;</button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Financials */}
        <section>
          <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <i className="fa-solid fa-coins text-indigo-500"></i> Financial Planning
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Annual Budget for Tuition</label>
              <input 
                type="number" name="annualBudgetTuition" value={profile.annualBudgetTuition} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. 15000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Currency (ISO Code)</label>
              <input 
                type="text" name="currencyCode" value={profile.currencyCode} onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. EUR, USD, NGN, SGD"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="flex items-center gap-3 p-4 bg-slate-50/50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200">
              <input 
                type="checkbox" name="mustWorkPartTime" checked={profile.mustWorkPartTime} onChange={handleChange}
                className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
              />
              <div className="text-left">
                <span className="block text-sm font-bold text-slate-700 leading-none">Work-Study Preference</span>
                <span className="text-[11px] text-slate-500">I intend to seek part-time employment to support my living costs.</span>
              </div>
            </label>
          </div>
        </section>

        <button 
          type="submit" 
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 transition-all transform hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center gap-3"
        >
          <i className="fa-solid fa-earth-asia animate-pulse"></i>
          Generate Global Advisor Plan
        </button>
      </form>

      {/* AI Assistant Sidebar */}
      <aside className="lg:col-span-1 space-y-4">
        <div className={`bg-indigo-900 text-white p-6 rounded-3xl shadow-xl transition-all duration-500 transform ${advice ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-70'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg">
              <i className="fa-solid fa-robot"></i>
            </div>
            <div>
              <h4 className="font-black text-sm uppercase tracking-widest leading-none">AI Advisor</h4>
              <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">Form Assistance</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative">
              {isGuidanceLoading && <div className="absolute inset-0 bg-indigo-900/50 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl"><i className="fa-solid fa-circle-notch animate-spin text-xl"></i></div>}
              <p className="text-sm font-medium leading-relaxed italic text-indigo-100 bg-white/10 p-4 rounded-2xl border border-white/5">
                {advice?.tip || "I'm analyzing your selections to help you build the perfect profile. Start by choosing your stream and country!"}
              </p>
            </div>

            {advice && (
              <div className="space-y-4 animate-fadeIn">
                <div>
                  <p className="text-[10px] font-black uppercase text-indigo-300 tracking-widest mb-2">Interest Suggestions</p>
                  <div className="flex flex-wrap gap-2">
                    {advice.suggestions.interests.map(i => (
                      <button 
                        key={i} 
                        type="button"
                        onClick={() => addInterest(i)}
                        className="bg-white/10 hover:bg-indigo-500 text-white border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold transition-all transform hover:scale-105 active:scale-95"
                      >
                        + {i}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase text-indigo-300 tracking-widest mb-2">Target Country Tips</p>
                  <div className="flex flex-wrap gap-2">
                    {advice.suggestions.targetCountries.map(c => (
                      <button 
                        key={c} 
                        type="button"
                        onClick={() => addCountry(c)}
                        className="bg-white/10 hover:bg-indigo-500 text-white border border-white/10 px-3 py-1.5 rounded-xl text-xs font-bold transition-all transform hover:scale-105 active:scale-95"
                      >
                        + {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
            <i className="fa-solid fa-circle-info text-indigo-400"></i> Why complete this?
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            A complete profile allows the advisor to find specific <strong>national scholarships</strong> and <strong>local job demand</strong> tailored to your background.
          </p>
        </div>
      </aside>
    </div>
  );
};

export default ProfileForm;
