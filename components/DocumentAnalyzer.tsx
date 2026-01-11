
import React, { useState } from 'react';
import { Language } from '../types';
import { analyzeLegalDocument } from '../services/geminiService';
import { FileSearch, Upload, Loader2, FileText, CheckCircle2, X } from 'lucide-react';
import { COLORS } from '../constants';

interface DocumentAnalyzerProps {
  language: Language;
}

const DocumentAnalyzer: React.FC<DocumentAnalyzerProps> = ({ language }) => {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    try {
      const base64 = image.split(',')[1];
      const result = await analyzeLegalDocument(base64, language);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please try a clearer image.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-5 h-full flex flex-col space-y-5 bg-white">
      <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 shadow-sm text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 bg-[#10b981]/5 rounded-full -mr-4 -mt-4" />
        <h2 className="text-xl font-bold text-[#1e3a8a] flex items-center justify-center gap-2 mb-3 relative">
          <FileSearch className="text-[#10b981]" />
          {language === Language.ENGLISH ? "Document Analysis" : "দলিল বিশ্লেষণ"}
        </h2>
        <p className="text-sm text-slate-500 mb-6 font-medium px-2">
          {language === Language.ENGLISH 
            ? "Submit a legal document for instant AI-powered interpretation and extraction."
            : "তাত্ক্ষণিক এআই-চালিত ব্যাখ্যা এবং এক্সট্রাকশনের জন্য একটি আইনি দলিল জমা দিন।"}
        </p>

        {!image ? (
          <label className="border-2 border-dashed border-slate-200 rounded-2xl p-10 flex flex-col items-center gap-4 cursor-pointer hover:border-[#10b981] hover:bg-white transition-all group bg-white">
            <div className="bg-[#1e3a8a]/5 p-4 rounded-full group-hover:bg-[#10b981]/10 transition-colors">
              <Upload size={32} className="text-[#1e3a8a] group-hover:text-[#10b981]" />
            </div>
            <span className="text-sm font-bold text-slate-600">
              {language === Language.ENGLISH ? "Select Document" : "দলিল নির্বাচন করুন"}
            </span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        ) : (
          <div className="space-y-5">
            <div className="relative group">
              <img src={image} alt="Selected doc" className="w-full max-h-56 object-contain rounded-xl border border-slate-200 bg-white shadow-lg" />
              <button 
                onClick={() => { setImage(null); setAnalysis(null); }}
                className="absolute -top-2 -right-2 bg-white text-slate-400 p-1.5 rounded-full shadow-md hover:text-red-500 transition-colors border border-slate-100"
              >
                <X size={16} />
              </button>
            </div>
            {!analysis && !isAnalyzing && (
              <button 
                onClick={startAnalysis}
                className="w-full bg-[#1e3a8a] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-[#1e3a8a]/20 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <CheckCircle2 size={20} className="text-[#10b981]" />
                {language === Language.ENGLISH ? "Start AI Processing" : "বিশ্লেষণ শুরু করুন"}
              </button>
            )}
          </div>
        )}
      </div>

      {isAnalyzing && (
        <div className="bg-white rounded-2xl border border-slate-100 p-10 flex flex-col items-center gap-5 animate-pulse shadow-sm">
          <div className="relative">
             <div className="absolute inset-0 bg-[#10b981]/20 rounded-full animate-ping" />
             <Loader2 size={40} className="animate-spin text-[#1e3a8a] relative" />
          </div>
          <p className="text-[#1e3a8a] font-bold tracking-tight">
            {language === Language.ENGLISH ? "Extracting Legal Clauses..." : "তথ্য সংগ্রহ করা হচ্ছে..."}
          </p>
        </div>
      )}

      {analysis && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xl shadow-slate-200/50 overflow-y-auto mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-50 pb-3">
            <div className="bg-[#10b981]/10 p-1.5 rounded-lg">
              <FileText className="text-[#10b981]" size={18} />
            </div>
            <h3 className="font-bold text-[#1e3a8a]">
              {language === Language.ENGLISH ? "Legal Findings" : "আইনি ফলাফল"}
            </h3>
          </div>
          <div className="text-sm prose prose-sm max-w-none prose-slate font-medium text-slate-700 leading-relaxed">
            {analysis}
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentAnalyzer;
