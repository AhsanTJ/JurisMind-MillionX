
import React from 'react';
import { UserMode, Language } from '../types';
import { User, Briefcase, GraduationCap, ChevronRight } from 'lucide-react';

interface ModeSwitcherProps {
  currentMode: UserMode;
  onModeChange: (mode: UserMode) => void;
  language: Language;
}

const ModeSwitcher: React.FC<ModeSwitcherProps> = ({ currentMode, onModeChange, language }) => {
  const modes = [
    {
      id: UserMode.CITIZEN,
      icon: <User size={20} />,
      title: language === Language.ENGLISH ? "Citizen" : "নাগরিক",
      desc: language === Language.ENGLISH ? "Simple guidance & rights" : "সহজ নির্দেশিকা ও অধিকার"
    },
    {
      id: UserMode.LAWYER,
      icon: <Briefcase size={20} />,
      title: language === Language.ENGLISH ? "Lawyer" : "আইনজীবী",
      desc: language === Language.ENGLISH ? "Structured IRAC reasoning" : "কাঠামোগত আইনি যুক্তি"
    },
    {
      id: UserMode.STUDENT,
      icon: <GraduationCap size={20} />,
      title: language === Language.ENGLISH ? "Student" : "শিক্ষার্থী",
      desc: language === Language.ENGLISH ? "Learning & case logic" : "শিক্ষাদান ও লজিক"
    }
  ];

  return (
    <div className="p-5 space-y-3 bg-white border-b border-slate-100">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
          {language === Language.ENGLISH ? "Select Workspace" : "ওয়ার্কস্পেস নির্বাচন করুন"}
        </h3>
      </div>
      <div className="grid grid-cols-1 gap-2">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => onModeChange(m.id)}
            className={`flex items-center gap-4 p-3 rounded-2xl transition-all border ${
              currentMode === m.id
                ? 'bg-[#1e3a8a]/5 border-[#1e3a8a]/20 ring-1 ring-[#1e3a8a]/10'
                : 'bg-slate-50 border-slate-100 hover:bg-white hover:shadow-sm'
            }`}
          >
            <div className={`p-2.5 rounded-xl ${
              currentMode === m.id ? 'bg-[#1e3a8a] text-white shadow-md shadow-[#1e3a8a]/20' : 'bg-white text-slate-400 border border-slate-100'
            }`}>
              {m.icon}
            </div>
            <div className="flex-1 text-left">
              <div className={`text-sm font-bold ${currentMode === m.id ? 'text-[#1e3a8a]' : 'text-slate-700'}`}>
                {m.title}
              </div>
              <div className="text-[10px] text-slate-400 font-medium">
                {m.desc}
              </div>
            </div>
            {currentMode === m.id && <ChevronRight size={16} className="text-[#10b981]" />}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModeSwitcher;
