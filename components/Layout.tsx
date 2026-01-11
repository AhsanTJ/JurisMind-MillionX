
import React from 'react';
import { AppTab, Language } from '../types';
import { MessageSquare, ScanSearch, Image as ImageIcon, History, Scale, Globe } from 'lucide-react';
import { COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, language, setLanguage }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white border-x border-slate-100 shadow-2xl overflow-hidden font-sans">
      {/* Header */}
      <header className="bg-[#1e3a8a] text-white px-5 py-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-xl">
            <Scale size={20} className="text-[#10b981]" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight leading-tight">JurisMind</h1>
            <p className="text-[10px] opacity-70 font-medium uppercase tracking-widest">Legal Intelligence</p>
          </div>
        </div>
        <button 
          onClick={() => setLanguage(language === Language.ENGLISH ? Language.BANGLA : Language.ENGLISH)}
          className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-white/20 transition-all active:scale-95 border border-white/5"
        >
          <Globe size={14} className="text-[#10b981]" />
          {language === Language.ENGLISH ? 'BN' : 'EN'}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative bg-white">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-slate-100 flex justify-around items-center pt-3 pb-7 px-4 shadow-[0_-10px_20px_-5px_rgba(30,58,138,0.05)]">
        <NavButton 
          active={activeTab === AppTab.CHAT} 
          onClick={() => setActiveTab(AppTab.CHAT)} 
          icon={<MessageSquare size={20} />} 
          label={language === Language.ENGLISH ? "Assistant" : "সহকারী"} 
        />
        <NavButton 
          active={activeTab === AppTab.ANALYZE} 
          onClick={() => setActiveTab(AppTab.ANALYZE)} 
          icon={<ScanSearch size={20} />} 
          label={language === Language.ENGLISH ? "Analyze" : "বিশ্লেষণ"} 
        />
        <NavButton 
          active={activeTab === AppTab.EDITOR} 
          onClick={() => setActiveTab(AppTab.EDITOR)} 
          icon={<ImageIcon size={20} />} 
          label={language === Language.ENGLISH ? "Editor" : "এডিটর"} 
        />
        <NavButton 
          active={activeTab === AppTab.HISTORY} 
          onClick={() => setActiveTab(AppTab.HISTORY)} 
          icon={<History size={20} />} 
          label={language === Language.ENGLISH ? "History" : "ইতিহাস"} 
        />
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1.5 transition-all duration-300 relative ${active ? 'text-[#1e3a8a]' : 'text-slate-400'}`}
  >
    <div className={`p-2 rounded-2xl transition-all duration-300 ${active ? 'bg-[#1e3a8a]/5 ring-1 ring-[#1e3a8a]/10' : ''}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-bold uppercase tracking-wider transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
    {active && (
      <span className="absolute -bottom-1.5 w-1 h-1 bg-[#1e3a8a] rounded-full" />
    )}
  </button>
);

export default Layout;
