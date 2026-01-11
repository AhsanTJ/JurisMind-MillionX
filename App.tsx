
import React, { useState } from 'react';
import { AppTab, Language, UserMode } from './types';
import Layout from './components/Layout';
import ChatInterface from './components/ChatInterface';
import DocumentAnalyzer from './components/DocumentAnalyzer';
import ImageEditor from './components/ImageEditor';
import ModeSwitcher from './components/ModeSwitcher';
import { Clock, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.CHAT);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [userMode, setUserMode] = useState<UserMode>(UserMode.CITIZEN);
  const [showModeSelector, setShowModeSelector] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.CHAT:
        return (
          <div className="flex flex-col h-full">
            {showModeSelector && (
              <ModeSwitcher 
                currentMode={userMode} 
                onModeChange={(m) => {
                  setUserMode(m);
                  setShowModeSelector(false);
                }} 
                language={language} 
              />
            )}
            <div className="flex-1 overflow-hidden">
              <ChatInterface language={language} mode={userMode} />
            </div>
          </div>
        );
      case AppTab.ANALYZE:
        return <DocumentAnalyzer language={language} />;
      case AppTab.EDITOR:
        return <ImageEditor language={language} />;
      case AppTab.HISTORY:
        return (
          <div className="p-8 flex flex-col items-center justify-center h-full text-slate-400 space-y-4 bg-white">
            <div className="bg-slate-50 p-8 rounded-full shadow-inner ring-1 ring-slate-100">
              <Clock size={48} className="text-[#10b981]" />
            </div>
            <p className="font-bold text-sm tracking-tight text-slate-500 text-center px-10">
              {language === Language.ENGLISH 
                ? "Your local search and legal analysis history will appear here once you start querying." 
                : "আপনার স্থানীয় অনুসন্ধান এবং বিশ্লেষণের ইতিহাস এখানে প্রদর্শিত হবে।"}
            </p>
          </div>
        );
      default:
        return <ChatInterface language={language} mode={userMode} />;
    }
  };

  // Override header button logic to include mode selection if on Chat tab
  const customHeaderAction = activeTab === AppTab.CHAT ? (
    <button 
      onClick={() => setShowModeSelector(!showModeSelector)}
      className={`p-2 rounded-xl transition-all ${showModeSelector ? 'bg-[#10b981] text-white shadow-lg shadow-[#10b981]/20' : 'bg-white/10 text-white'}`}
    >
      <Settings size={18} />
    </button>
  ) : null;

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      language={language} 
      setLanguage={setLanguage}
    >
      {/* Optional Mode Settings overlay trigger button integrated via Header in Layout */}
      <div className="absolute top-4 right-20 z-30">
        {customHeaderAction}
      </div>
      {renderContent()}
    </Layout>
  );
};

export default App;
