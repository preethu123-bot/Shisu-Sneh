import { useState } from "react";
import { useBaby } from "../../contexts/BabyContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { motion } from "motion/react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Plus, Weight, Calendar as CalendarIcon, TrendingUp, User, Info, Baby as BabyIcon, Trash2, Edit2, Check, X as XIcon } from "lucide-react";
import { format } from "date-fns";
import React from "react";

export function Overview() {
  const { selectedBaby, weightLogs, addWeightLog, updateWeightLog, deleteWeightLog } = useBaby();
  const { language, t } = useLanguage();
  const [newWeight, setNewWeight] = useState("");
  const [isAddingWeight, setIsAddingWeight] = useState(false);
  const [editingLogId, setEditingLogId] = useState<string | null>(null);
  const [editWeight, setEditWeight] = useState("");
  const [editDate, setEditDate] = useState("");

  if (!selectedBaby) return null;

  const chartData = weightLogs
    .map(log => ({
      date: format(log.date.toDate ? log.date.toDate() : new Date(log.date), 'MMM dd'),
      weight: log.weight,
      timestamp: log.date.toDate ? log.date.toDate().getTime() : new Date(log.date).getTime()
    }))
    .sort((a, b) => a.timestamp - b.timestamp);

  const handleSubmitWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeight) return;
    await addWeightLog(parseFloat(newWeight), new Date());
    setNewWeight("");
    setIsAddingWeight(false);
  };

  const handleStartEdit = (log: any) => {
    setEditingLogId(log.id);
    setEditWeight(log.weight.toString());
    setEditDate(format(log.date.toDate ? log.date.toDate() : new Date(log.date), 'yyyy-MM-dd'));
  };

  const handleSaveEdit = async (logId: string) => {
    if (!editWeight || !editDate) return;
    await updateWeightLog(logId, parseFloat(editWeight), new Date(editDate));
    setEditingLogId(null);
  };

  const sortedLogs = [...weightLogs].sort((a, b) => {
    const timeA = a.date.toDate ? a.date.toDate().getTime() : new Date(a.date).getTime();
    const timeB = b.date.toDate ? b.date.toDate().getTime() : new Date(b.date).getTime();
    return timeB - timeA;
  });

  const getAgeInMonths = () => {
    const dob = selectedBaby.dob.toDate ? selectedBaby.dob.toDate() : new Date(selectedBaby.dob);
    return Math.floor((new Date().getTime() - dob.getTime()) / (1000 * 60 * 60 * 24 * 30.44));
  };

  const currentWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : selectedBaby.birthWeight;
  const weightGain = (currentWeight - selectedBaby.birthWeight).toFixed(1);

  const getConditionStatus = () => {
    const months = getAgeInMonths();
    const gain = parseFloat(weightGain);
    
    if (months === 0) return { label: language === 'kn' ? 'ನವಜಾತ' : 'Newborn', color: 'text-rose-500' };
    
    const expectedMinGain = months * 0.4;
    if (gain < expectedMinGain) return { label: language === 'kn' ? 'ಪರೀಕ್ಷೆ ಅಗತ್ಯ' : 'Check Up', color: 'text-amber-500' };
    return { label: t('optimal'), color: 'text-emerald-500' };
  };

  const condition = getConditionStatus();

  return (
    <div className="space-y-6 animate-stagger-fade">
      {/* Detailed Baby Info Card */}
      <div className="soft-card bg-white border-rose-100 flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-rose-500 rounded-[2rem] flex items-center justify-center text-white shadow-lg shadow-rose-200">
              <BabyIcon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{selectedBaby.name}</h2>
              <p className="text-gray-500 text-sm font-medium">{format(selectedBaby.dob.toDate ? selectedBaby.dob.toDate() : new Date(selectedBaby.dob), 'PPPP')}</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => {
                const event = new CustomEvent('open-edit-baby');
                window.dispatchEvent(event);
              }}
              className="p-3 bg-gray-100 text-gray-500 rounded-2xl hover:bg-rose-50 hover:text-rose-500 transition-all flex items-center gap-2 text-xs font-bold"
            >
              <Edit2 className="w-4 h-4" /> {t('editProfile')}
            </button>
            <button 
              onClick={() => {
                const event = new CustomEvent('open-edit-baby');
                window.dispatchEvent(event);
                // The modal will open, and the user can see the delete button there.
                // Or I can trigger the delete confirm directly if I want.
                // For now, opening the Edit modal is a good step as it contains the delete button.
              }}
              className="p-3 bg-gray-100 text-gray-500 rounded-2xl hover:bg-rose-50 hover:text-rose-500 transition-all flex items-center gap-2 text-xs font-bold"
            >
              <Trash2 className="w-4 h-4" /> {language === 'en' ? 'Delete' : 'ಅಳಿಸಿ'}
            </button>
          </div>
        </div>
        
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            <div className="p-3 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{t('gender')}</p>
              <p className="font-bold text-gray-700 capitalize">{t(selectedBaby.gender as any)}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{t('birthWeight')}</p>
              <p className="font-bold text-gray-700">{selectedBaby.birthWeight} kg</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{t('bloodGroup')}</p>
              <p className="font-bold text-gray-700">{selectedBaby.bloodGroup || 'N/A'}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-2xl">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{t('gain')}</p>
              <p className="font-bold text-emerald-600">+{weightGain} kg</p>
            </div>
          </div>
        </div>

        <div className="md:w-64 border-t md:border-t-0 md:border-l border-rose-50 pt-6 md:pt-0 md:pl-8 space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('parentDetails')}</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center text-rose-400">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">{t('mother')}</p>
                <p className="text-sm font-bold text-gray-700">{selectedBaby.motherName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-400">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">{t('father')}</p>
                <p className="text-sm font-bold text-gray-700">{selectedBaby.fatherName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="soft-card flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
            <CalendarIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('age')}</p>
            <p className="text-xl font-bold text-gray-800">{getAgeInMonths()} {language === 'kn' ? 'ತಿಂಗಳುಗಳು' : 'Months'}</p>
          </div>
        </div>
        <div className="soft-card flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600">
            <Weight className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('currentWeight')}</p>
            <p className="text-xl font-bold text-gray-800">{currentWeight} kg</p>
          </div>
        </div>
        <div className="soft-card flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('condition')}</p>
            <div className="flex items-center gap-2">
              <p className={`text-xl font-bold ${condition.color}`}>{condition.label}</p>
              <Info className="w-4 h-4 text-gray-300" />
            </div>
          </div>
        </div>
      </div>

      <div className="soft-card bg-white">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{t('momentum')}</h3>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Weight trajectory from birth</p>
          </div>
          <button 
            onClick={() => setIsAddingWeight(!isAddingWeight)}
            className="soft-button bg-gray-900 text-white !px-4 !py-2 text-xs font-bold"
          >
            <Plus className="w-4 h-4" /> {t('addRecord')}
          </button>
        </div>

        {isAddingWeight && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            onSubmit={handleSubmitWeight}
            className="mb-8 p-6 bg-rose-50/30 rounded-3xl flex flex-col sm:flex-row gap-4 items-end"
          >
            <div className="flex-1 space-y-2 w-full">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">{t('newMeasurement')}</label>
              <input
                autoFocus
                type="number"
                step="0.01"
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                className="w-full bg-white border border-rose-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all font-bold"
              />
            </div>
            <button 
              type="submit"
              className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all active:scale-95 w-full sm:w-auto"
            >
              {t('save')}
            </button>
          </motion.form>
        )}

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#fee2e2" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 600 }}
                dy={16}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 600 }}
                unit="kg"
              />
              <Tooltip 
                contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                itemStyle={{ color: '#f43f5e', fontWeight: 700 }}
              />
              <Area 
                type="monotone" 
                dataKey="weight" 
                stroke="#f43f5e" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorWeight)" 
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-12">
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6 px-1">Weight Records</h4>
          <div className="space-y-4">
            {sortedLogs.map((log) => (
              <div key={log.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-all group">
                <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 shrink-0">
                  <Weight className="w-5 h-5" />
                </div>
                
                {editingLogId === log.id ? (
                  <div className="flex-1 flex flex-col sm:flex-row gap-3">
                    <input 
                      type="number" 
                      step="0.01"
                      className="bg-white border border-rose-200 rounded-lg px-3 py-2 text-sm font-bold w-full sm:w-24"
                      value={editWeight}
                      onChange={(e) => setEditWeight(e.target.value)}
                    />
                    <input 
                      type="date" 
                      className="bg-white border border-rose-200 rounded-lg px-3 py-2 text-sm font-bold flex-1"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <button onClick={() => handleSaveEdit(log.id)} className="p-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
                        <Check className="w-4 h-4" />
                      </button>
                      <button onClick={() => setEditingLogId(null)} className="p-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition-colors">
                        <XIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{log.weight} kg</p>
                      <p className="text-xs text-gray-400 font-medium">
                        {format(log.date.toDate ? log.date.toDate() : new Date(log.date), 'MMMM dd, yyyy')}
                      </p>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleStartEdit(log)}
                        className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteWeightLog(log.id)}
                        className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
