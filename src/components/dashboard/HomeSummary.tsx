import { useBaby } from "../../contexts/BabyContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { motion } from "motion/react";
import { ShieldCheck, CheckCircle2, TrendingUp, ChevronRight, Activity, BookOpen } from "lucide-react";
import { format } from "date-fns";
import React from "react";

export function HomeSummary({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const { babies, selectedBaby, setSelectedBaby, vaccinations, milestones, weightLogs } = useBaby();
  const { t } = useLanguage();

  if (!selectedBaby) return null;

  const nextVaccine = [...vaccinations]
    .filter(v => !v.completed)
    .sort((a, b) => {
      const dateA = a.dueDate.toDate ? a.dueDate.toDate() : new Date(a.dueDate);
      const dateB = b.dueDate.toDate ? b.dueDate.toDate() : new Date(b.dueDate);
      return dateA.getTime() - dateB.getTime();
    })[0];

  const recentMilestones = [...milestones].filter(m => m.completed).length;
  const currentWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : selectedBaby.birthWeight;

  const CARDS = [
    {
      id: 'overview',
      title: t('currentWeight'),
      value: `${currentWeight} kg`,
      desc: t('momentum'),
      icon: Activity,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      id: 'vaccinations',
      title: t('nextVaccine'),
      value: nextVaccine?.name || 'All done!',
      desc: nextVaccine ? `${format(nextVaccine.dueDate.toDate ? nextVaccine.dueDate.toDate() : new Date(nextVaccine.dueDate), 'MMM dd')}` : 'Up to date',
      icon: ShieldCheck,
      color: 'text-violet-600',
      bg: 'bg-violet-50'
    },
    {
      id: 'milestones',
      title: t('milestones'),
      value: `${recentMilestones} ${t('unlocked')}`,
      desc: t('viewDevelopment'),
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      id: 'feeding',
      title: t('feeding'),
      value: t('dailyAdvice'),
      desc: t('careAdvisor'),
      icon: BookOpen,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    }
  ];

  return (
    <div className="space-y-8 animate-stagger-fade">
      <div className="soft-card bg-rose-500 text-white border-0 p-8 shadow-xl shadow-rose-200/50">
        <h2 className="text-xl font-bold mb-2">{t('appName')}</h2>
        <p className="opacity-90 leading-relaxed text-sm mb-6 max-w-lg font-medium">
          {t('trackingJourney', { name: selectedBaby.name })}
        </p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">{t('healthStatus')}</p>
            <p className="text-lg font-bold">{t('progressingWell')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              whileHover={{ y: -4 }}
              onClick={() => setActiveTab(card.id)}
              className="soft-card cursor-pointer group hover:border-rose-200 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 ${card.bg} ${card.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7" />
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-rose-400 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">{card.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mb-1">{card.value}</p>
              <p className="text-xs text-gray-400 font-medium">{card.desc}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="pt-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('myBabies')}</h3>
          <span className="text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full">{babies.length} Profiles</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {babies.map((baby) => (
            <button
              key={baby.id}
              onClick={() => setSelectedBaby(baby)}
              className={`flex items-center gap-4 p-4 rounded-3xl border-2 transition-all ${
                selectedBaby.id === baby.id 
                  ? 'bg-rose-50 border-rose-200 shadow-sm' 
                  : 'bg-white border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                selectedBaby.id === baby.id ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-gray-100 text-gray-400'
              }`}>
                <Activity className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-gray-900 leading-none mb-1">{baby.name}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t((baby.gender as any))}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
