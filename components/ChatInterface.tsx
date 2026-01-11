
import React, { useState, useRef, useEffect } from 'react';
import { Message, Language, UserMode } from '../types';
import { chatWithLegalAI } from '../services/geminiService';
import { Send, User as UserIcon, Bot, Loader2, Info, Mic, ChevronDown, ChevronUp } from 'lucide-react';
import { LEGAL_DISCLAIMER, BANGLA_DISCLAIMER } from '../constants';

interface ChatInterfaceProps {
  language: Language;
  mode: UserMode;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ language, mode }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: language === Language.ENGLISH 
        ? `Welcome to JurisMind (${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode). I am ready to assist with your legal inquiries regarding Bangladesh.` 
        : `জুরিসমাইন্ডে স্বাগতম (${mode === UserMode.CITIZEN ? 'নাগরিক' : mode === UserMode.LAWYER ? 'আইনজীবী' : 'শিক্ষার্থী'} মোড)। আমি বাংলাদেশের আইনি বিষয়ে আপনার সহায়তায় প্রস্তুত।`,
      timestamp: new Date(),
      mode: mode
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
      mode: mode
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const response = await chatWithLegalAI(input, history, language, mode);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        mode: mode
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: language === Language.ENGLISH 
          ? "I apologize, but I encountered a technical difficulty. Please try again." 
          : "দুঃখিত, একটি প্রযুক্তিগত ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
        timestamp: new Date(),
        mode: mode
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Dynamic Header Badge for Mode */}
      <div className="px-5 py-2 flex items-center justify-between bg-slate-50 border-b border-slate-100">
        <div className="flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full animate-pulse ${mode === UserMode.CITIZEN ? 'bg-[#10b981]' : mode === UserMode.LAWYER ? 'bg-[#1e3a8a]' : 'bg-amber-500'}`} />
           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
             {language === Language.ENGLISH ? `${mode} mode active` : `${mode === UserMode.CITIZEN ? 'নাগরিক' : mode === UserMode.LAWYER ? 'আইনজীবী' : 'শিক্ষার্থী'} মোড সক্রিয়`}
           </span>
        </div>
        <Info size={14} className="text-slate-300" />
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-6">
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} language={language} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center gap-3">
              <Loader2 size={16} className="animate-spin text-[#10b981]" />
              <span className="text-sm text-slate-500 font-medium italic">
                {language === Language.ENGLISH ? `Reasoning as ${mode}...` : `${mode === UserMode.CITIZEN ? 'নাগরিক' : mode === UserMode.LAWYER ? 'আইনজীবী' : 'শিক্ষার্থী'} হিসেবে বিশ্লেষণ চলছে...`}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100 space-y-3">
        {/* Quick Suggestion Chips based on mode */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {mode === UserMode.CITIZEN && (
            <>
              <SuggestionChip text={language === Language.ENGLISH ? "Property dispute help" : "জমি সংক্রান্ত সমস্যা"} onClick={() => setInput(language === Language.ENGLISH ? "Help me with a property dispute" : "জমি জমা নিয়ে সমস্যার সমাধান দিন")} />
              <SuggestionChip text={language === Language.ENGLISH ? "Marriage laws" : "বিবাহ আইন"} onClick={() => setInput(language === Language.ENGLISH ? "What are the marriage laws in BD?" : "বাংলাদেশে বিয়ের আইনগুলো কী?")} />
            </>
          )}
          {mode === UserMode.LAWYER && (
            <>
              <SuggestionChip text={language === Language.ENGLISH ? "Analyze precedent" : "নজির বিশ্লেষণ"} onClick={() => setInput(language === Language.ENGLISH ? "Analyze recent precedents for writ petitions" : "রিট পিটিশনের সাম্প্রতিক নজির বিশ্লেষণ করুন")} />
              <SuggestionChip text={language === Language.ENGLISH ? "Draft FIR facts" : "এফআইআর তথ্য খসড়া"} onClick={() => setInput(language === Language.ENGLISH ? "Help draft essential facts for an FIR" : "একটি এফআইআর-এর প্রয়োজনীয় তথ্য খসড়া করতে সাহায্য করুন")} />
            </>
          )}
        </div>

        <div className="flex items-center gap-2 bg-slate-50 rounded-2xl p-1.5 ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-[#1e3a8a]/20 transition-all shadow-inner">
          <button className="p-2 text-slate-400 hover:text-[#1e3a8a] transition-colors">
            <Mic size={20} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={language === Language.ENGLISH ? `Message JurisMind...` : `জুরিসমাইন্ডকে মেসেজ লিখুন...`}
            className="flex-1 bg-transparent border-none focus:outline-none text-sm px-2 py-2 font-medium text-slate-700 placeholder:text-slate-300"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-[#1e3a8a] text-white p-2.5 rounded-xl disabled:opacity-20 hover:scale-105 active:scale-95 transition-all shadow-md shadow-[#1e3a8a]/20"
          >
            <Send size={18} />
          </button>
        </div>
        
        <div className="text-[9px] text-center text-slate-300 font-medium px-4">
          {language === Language.ENGLISH ? LEGAL_DISCLAIMER : BANGLA_DISCLAIMER}
        </div>
      </div>
    </div>
  );
};

const SuggestionChip = ({ text, onClick }: { text: string, onClick: () => void }) => (
  <button onClick={onClick} className="shrink-0 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-[10px] font-bold text-slate-500 hover:bg-slate-200 transition-colors whitespace-nowrap">
    {text}
  </button>
);

const ChatMessage = ({ message, language }: { message: Message, language: Language }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[90%] relative ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block px-4 py-3 shadow-sm text-sm leading-relaxed transition-all duration-300 ${
          message.role === 'user' 
            ? 'bg-[#1e3a8a] text-white rounded-2xl rounded-tr-none' 
            : 'bg-white text-slate-800 border border-slate-100 rounded-2xl rounded-tl-none ring-1 ring-slate-50'
        }`}>
          {isAssistant && (
            <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-50">
               <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 bg-[#1e3a8a]/10 rounded-lg flex items-center justify-center">
                    <Bot size={12} className="text-[#10b981]" />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#1e3a8a]/60">JurisMind AI</span>
               </div>
               <button onClick={() => setIsExpanded(!isExpanded)} className="text-slate-300 hover:text-slate-500">
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
               </button>
            </div>
          )}
          
          {isExpanded ? (
            <div className="text-sm prose prose-sm max-w-none whitespace-pre-wrap font-medium break-words">
              {message.content}
            </div>
          ) : (
            <div className="text-[11px] text-slate-400 italic">
              {language === Language.ENGLISH ? "Legal analysis hidden. Click to expand." : "আইনি বিশ্লেষণ লুকানো আছে। দেখতে ক্লিক করুন।"}
            </div>
          )}
        </div>
        
        <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-slate-300 font-bold uppercase tracking-tighter px-1">
          <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          {message.role === 'user' && <UserIcon size={10} />}
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
