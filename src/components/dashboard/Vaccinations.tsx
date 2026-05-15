import { useBaby } from "../../contexts/BabyContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { motion } from "motion/react";
import { ShieldCheck, Calendar, Info, CheckCircle2, Circle } from "lucide-react";
import { format } from "date-fns";

export function Vaccinations() {
  const { vaccinations, toggleVaccination } = useBaby();
  const { t, language } = useLanguage();

  const sortedVaccines = [...vaccinations].sort((a, b) => {
    const dateA = a.dueDate.toDate ? a.dueDate.toDate() : new Date(a.dueDate);
    const dateB = b.dueDate.toDate ? b.dueDate.toDate() : new Date(b.dueDate);
    return dateA.getTime() - dateB.getTime();
  });

  const groups = sortedVaccines.reduce((acc: any, v) => {
    const date = v.dueDate.toDate ? v.dueDate.toDate() : new Date(v.dueDate);
    const label = format(date, 'MMM yyyy');
    if (!acc[label]) acc[label] = [];
    acc[label].push(v);
    return acc;
  }, {});

  const completedCount = vaccinations.filter(v => v.completed).length;

  return (
    <div className="space-y-8 animate-stagger-fade">
      <div className="soft-card bg-violet-600 text-white border-0 shadow-xl shadow-violet-200/50 p-8">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold">{t('vaccinationPlan')}</h3>
          <ShieldCheck className="w-8 h-8 opacity-[0.3]" />
        </div>
        <div className="flex items-end gap-3 mt-4">
          <p className="text-5xl font-bold">{completedCount}</p>
          <p className="mb-2 opacity-80 font-medium">{t('of')} {vaccinations.length} {language === 'kn' ? 'ಲಸಿಕೆಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ' : 'doses complete'}</p>
        </div>
        <div className="w-full bg-white/10 h-3 rounded-full mt-8 overflow-hidden backdrop-blur-sm">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / (vaccinations.length || 1)) * 100}%` }}
            className="bg-white h-full shadow-[0_0_15px_rgba(255,255,255,1)]"
          />
        </div>
      </div>

      <div className="space-y-12 relative before:absolute before:left-[1.75rem] before:top-4 before:bottom-4 before:w-0.5 before:bg-violet-100/50">
        {Object.keys(groups).map((period) => (
          <div key={period} className="space-y-6 relative">
            <div className="flex items-center gap-5 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-violet-50 border-2 border-white shadow-md flex items-center justify-center z-10 relative">
                <Calendar className="w-6 h-6 text-violet-500" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 tracking-tight text-lg">{period}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{language === 'kn' ? 'ನಿಗದಿತ ಅವಧಿ' : 'Scheduled Period'}</p>
              </div>
            </div>

            <div className="space-y-4 pl-14">
              {groups[period].map((v: any) => {
                const dueDate = v.dueDate.toDate ? v.dueDate.toDate() : new Date(v.dueDate);
                const isOverdue = !v.completed && dueDate < new Date();
                
                return (
                  <motion.div 
                    key={v.id}
                    whileHover={{ x: 4 }}
                    onClick={() => toggleVaccination(v.id, !v.completed)}
                    className={`soft-card py-6 flex items-center gap-8 cursor-pointer border-l-4 transition-all ${
                      v.completed 
                        ? 'border-l-emerald-400 opacity-60 bg-gray-50/50' 
                        : isOverdue 
                          ? 'border-l-rose-400 bg-rose-50/20' 
                          : 'border-l-violet-400 bg-white hover:border-violet-500 shadow-sm'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center shrink-0 shadow-sm ${
                      v.completed ? 'bg-emerald-100 text-emerald-600' : 'bg-violet-100 text-violet-600'
                    }`}>
                      {v.completed ? <CheckCircle2 className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
                    </div>
                    
                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center gap-3">
                        <h4 className={`font-bold text-base truncate ${v.completed ? 'line-through text-gray-400 font-medium' : 'text-gray-900'}`}>
                          {v.name}
                        </h4>
                        {isOverdue && <span className="bg-rose-100 text-rose-600 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wide">{t('overdue')}</span>}
                      </div>
                      <p className="text-xs text-gray-500 font-medium mt-1">
                         {v.disease}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className={`text-lg font-bold leading-none ${isOverdue ? 'text-rose-500 font-black' : 'text-gray-800'}`}>
                        {format(dueDate, 'do')}
                      </p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mt-1 tracking-wider">{language === 'kn' ? 'ದಿನಾಂಕ' : 'Date'}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
