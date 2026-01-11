
import React, { useState } from 'react';
import { Language } from '../types';
import { editLegalImage } from '../services/geminiService';
import { Wand2, Upload, Loader2, Sparkles, Send, RefreshCcw } from 'lucide-react';
import { COLORS } from '../constants';

interface ImageEditorProps {
  language: Language;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ language }) => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt.trim() || isProcessing) return;
    setIsProcessing(true);
    try {
      const base64 = image.split(',')[1];
      const result = await editLegalImage(base64, prompt);
      setEditedImage(result);
    } catch (error) {
      console.error(error);
      alert("Editing failed. Our AI model encountered a temporary issue.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-5 h-full flex flex-col space-y-5 bg-white">
      <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#1e3a8a] flex items-center gap-2 mb-2">
          <Wand2 className="text-[#10b981]" />
          {language === Language.ENGLISH ? "Evidence Editor" : "এভিডেন্স এডিটর"}
        </h2>
        <p className="text-sm text-slate-500 mb-6 font-medium">
          {language === Language.ENGLISH 
            ? "Refine evidence photos or obfuscate sensitive data using natural language."
            : "সাক্ষ্যের ছবি উন্নত করুন বা সংবেদনশীল তথ্য গোপন করতে এআই ব্যবহার করুন।"}
        </p>

        {!image ? (
          <label className="border-2 border-dashed border-slate-200 rounded-2xl p-10 flex flex-col items-center gap-4 cursor-pointer hover:border-[#10b981] hover:bg-white transition-all bg-white group">
            <div className="bg-[#1e3a8a]/5 p-4 rounded-full group-hover:bg-[#10b981]/10 transition-colors">
              <Upload size={32} className="text-[#1e3a8a] group-hover:text-[#10b981]" />
            </div>
            <span className="text-sm font-bold text-slate-600">
              {language === Language.ENGLISH ? "Select Image" : "ছবি নির্বাচন করুন"}
            </span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        ) : (
          <div className="space-y-6">
            <div className="flex gap-3 h-44">
              <div className="flex-1 border border-slate-200 rounded-xl overflow-hidden relative shadow-inner bg-white">
                <img src={image} className="w-full h-full object-cover" alt="Original" />
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Original</div>
              </div>
              {editedImage && (
                <div className="flex-1 border-2 border-[#10b981] rounded-xl overflow-hidden relative animate-in zoom-in slide-in-from-right-4 duration-500 shadow-lg shadow-[#10b981]/10">
                  <img src={editedImage} className="w-full h-full object-cover" alt="Edited" />
                  <div className="absolute top-2 left-2 bg-[#10b981] text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-sm">Enhanced</div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-2.5 ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-[#1e3a8a]/20 shadow-sm transition-all">
              <Sparkles size={18} className="text-[#10b981] shrink-0" />
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={language === Language.ENGLISH ? "E.g. 'Obfuscate person on left'" : "'বামের ব্যক্তির মুখ অস্পষ্ট করুন'"}
                className="flex-1 bg-transparent border-none focus:outline-none text-sm font-medium py-1 text-slate-700"
              />
              <button 
                onClick={handleEdit}
                disabled={!prompt.trim() || isProcessing}
                className="bg-[#1e3a8a] text-white p-2.5 rounded-xl disabled:opacity-20 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#1e3a8a]/20"
              >
                {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </div>
            
            <button 
              onClick={() => { setImage(null); setEditedImage(null); setPrompt(''); }}
              className="w-full text-slate-400 text-[11px] uppercase font-bold tracking-[0.2em] flex items-center justify-center gap-2 py-2 hover:text-[#1e3a8a] transition-colors"
            >
              <RefreshCcw size={12} />
              {language === Language.ENGLISH ? "Discard Changes" : "রিসেট করুন"}
            </button>
          </div>
        )}
      </div>

      <div className="bg-[#10b981]/5 rounded-2xl p-4 text-[11px] text-[#1e3a8a]/70 flex gap-3 border border-[#10b981]/10 font-medium leading-relaxed">
        <Sparkles size={16} className="text-[#10b981] shrink-0" />
        <p>
          {language === Language.ENGLISH 
            ? "Tip: Try commands like 'Make text sharper', 'Highlight the signature', or 'Black out personal details'."
            : "টিপ: 'টেক্সট আরও পরিষ্কার করুন', 'স্বাক্ষরটি হাইলাইট করুন' বা 'ব্যক্তিগত তথ্য ঢেকে দিন' এমন কমান্ড ব্যবহার করুন।"}
        </p>
      </div>
    </div>
  );
};

export default ImageEditor;
