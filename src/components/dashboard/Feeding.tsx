import { useState, useEffect } from "react";
import { useBaby } from "../../contexts/BabyContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { GoogleGenAI } from "@google/genai";
import { motion } from "motion/react";
import { Sparkles, Heart, Info, HelpCircle, Thermometer, Moon } from "lucide-react";

export function Feeding() {
  const { selectedBaby } = useBaby();
  const { language, t } = useLanguage();
  const [tips, setTips] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const getAgeInMonths = () => {
    if (!selectedBaby) return 0;
    const dob = selectedBaby.dob.toDate ? selectedBaby.dob.toDate() : new Date(selectedBaby.dob);
    return Math.floor((new Date().getTime() - dob.getTime()) / (1000 * 60 * 60 * 24 * 30.44));
  };

  const fetchTips = async () => {
    if (!selectedBaby) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const age = getAgeInMonths();
      const prompt = `You are a professional pediatric care expert (Shishu-Sneh Advisor). 
      The baby is ${age} months old and gender is ${selectedBaby.gender}.
      Language: ${language === 'kn' ? 'Kannada' : 'English'}.
      
      Provide 4-5 expert care tips covering:
      1. Feeding (breast milk/solids based on age)
      2. Sleep routine
      3. Hygiene/Skin care
      4. Early development play
      
      Tone: Encouraging, soft, traditional yet scientific.
      Use bullet points. Keep it concise.
      If language is Kannada, use the Kannada script.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      });
      
      setTips(response.text || "Unable to generate tips at this moment.");
    } catch (error) {
      console.error(error);
      setTips(language === 'kn' ? "ಸಲಹೆಗಳನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ." : "Unable to load tips.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTips();
  }, [selectedBaby, language]);

  return (
    <div className="space-y-6 animate-stagger-fade">
      <div className="soft-card bg-amber-500 text-white border-0 shadow-lg shadow-amber-200/50 p-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">{t('careAdvisor')}</h3>
          <Sparkles className="w-8 h-8 opacity-40 animate-pulse" />
        </div>
        <p className="text-sm opacity-90 leading-relaxed max-w-sm font-medium">
          {language === 'kn' ? 
            `${selectedBaby?.name} ಗಾಗಿ ${getAgeInMonths()} ತಿಂಗಳ ವಯಸ್ಸಿನ ವಿಶೇಷ ಆರೈಕೆ ಸಲಹೆಗಳು.` : 
            `Tailored care and feeding tips for ${selectedBaby?.name} at ${getAgeInMonths()} months.`}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="soft-card bg-blue-50 border-blue-100 p-4 flex items-center gap-3">
          <Moon className="w-5 h-5 text-blue-500" />
          <span className="text-xs font-bold text-blue-700">{language === 'kn' ? 'ನಿದ್ರೆ' : 'Sleep'}</span>
        </div>
        <div className="soft-card bg-rose-50 border-rose-100 p-4 flex items-center gap-3">
          <Heart className="w-5 h-5 text-rose-500" />
          <span className="text-xs font-bold text-rose-700">{language === 'kn' ? 'ಆರೋಗ್ಯ' : 'Hygiene'}</span>
        </div>
        <div className="soft-card bg-emerald-50 border-emerald-100 p-4 flex items-center gap-3">
          <Thermometer className="w-5 h-5 text-emerald-500" />
          <span className="text-xs font-bold text-emerald-700">{language === 'kn' ? 'ಬೆಳವಣಿಗೆ' : 'Play'}</span>
        </div>
      </div>

      <div className="soft-card relative overflow-hidden bg-white p-8">
        <div className="absolute top-0 right-0 p-8 opacity-[0.02] pointer-events-none">
          <Heart className="w-64 h-64 rotate-12" />
        </div>
        
        <h4 className="flex items-center gap-2 text-amber-600 font-bold mb-8 text-lg underline underline-offset-8 decoration-amber-200">
          <Info className="w-5 h-5" /> {language === 'kn' ? 'ವೈದ್ಯಕೀಯ ಶಿಫಾರಸು' : 'Expert Advice'}
        </h4>

        {loading ? (
          <div className="space-y-6">
            <div className="h-4 bg-gray-50 rounded-full w-full animate-pulse" />
            <div className="h-4 bg-gray-50 rounded-full w-5/6 animate-pulse" />
            <div className="h-4 bg-gray-50 rounded-full w-4/6 animate-pulse" />
          </div>
        ) : (
          <div className="markdown-body prose prose-amber max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap font-medium">
            {tips}
          </div>
        )}

        <button 
          onClick={fetchTips}
          disabled={loading}
          className="mt-10 soft-button bg-amber-50 text-amber-600 border-amber-200 !px-6 !py-3 flex items-center gap-2 disabled:opacity-50 mx-auto"
        >
          {loading ? "..." : t('refreshAdvice')}
        </button>
      </div>

      <div className="bg-blue-50/50 rounded-[2rem] p-8 flex gap-6 border border-blue-100/50">
        <HelpCircle className="w-8 h-8 text-blue-400 shrink-0" />
        <p className="text-xs text-blue-800 leading-relaxed font-medium">
          {t('disclaimer')}
        </p>
      </div>
    </div>
  );
}
