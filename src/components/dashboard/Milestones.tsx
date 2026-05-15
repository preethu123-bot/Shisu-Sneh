import { useBaby } from "../../contexts/BabyContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { motion } from "motion/react";
import { CheckCircle2, Trophy, Star, ChevronRight, Circle } from "lucide-react";

export function Milestones() {
  const { milestones, toggleMilestone } = useBaby();
  const { t, language } = useLanguage();

  const categories = Array.from(new Set(milestones.map(m => m.category)));
  const completedCount = milestones.filter(m => m.completed).length;

  return (
    <div className="space-y-8 animate-stagger-fade">
      <div className="soft-card bg-emerald-600 text-white border-0 shadow-xl shadow-emerald-200/50 p-8">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold">{language === 'kn' ? 'ಅಭಿವೃದ್ಧಿ ಪಥ' : 'Developmental Journey'}</h3>
          <Trophy className="w-8 h-8 opacity-40 shadow-sm" />
        </div>
        <div className="flex items-end gap-3 mt-4">
          <p className="text-5xl font-bold">{completedCount}</p>
          <p className="mb-2 opacity-80 font-medium">{language === 'kn' ? 'ಮೈಲಿಗಲ್ಲುಗಳನ್ನು ತಲುಪಲಾಗಿದೆ' : `milestones unlocked of ${milestones.length}`}</p>
        </div>
        <div className="flex gap-3 mt-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-6 h-6 ${i < Math.floor(completedCount / (milestones.length / 5)) ? 'fill-yellow-300 text-yellow-300 drop-shadow-sm' : 'text-white/20'}`} />
          ))}
        </div>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => (
          <div key={cat} className="space-y-6">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-3 px-2">
              <span className="w-1.5 h-6 bg-emerald-400 rounded-full" /> {cat}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {milestones.filter(m => m.category === cat).map((m) => (
                <motion.div 
                  key={m.id}
                  whileHover={{ y: -4 }}
                  onClick={() => toggleMilestone(m.id, !m.completed)}
                  className={`soft-card py-6 px-6 flex items-center gap-5 cursor-pointer transition-all border-2 ${
                    m.completed ? 'bg-emerald-50/50 border-emerald-100 shadow-sm shadow-emerald-100/50' : 'bg-white border-gray-50 hover:border-emerald-100'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center shrink-0 shadow-sm ${
                    m.completed ? 'bg-emerald-500 text-white shadow-emerald-200' : 'bg-gray-50 text-gray-300'
                  }`}>
                    {m.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                  </div>
                  <div className="flex-1">
                    <p className={`text-base font-bold leading-tight ${m.completed ? 'text-emerald-900 font-bold' : 'text-gray-700'}`}>
                      {m.name}
                    </p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase mt-1.5 tracking-wider">{m.ageRange}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
