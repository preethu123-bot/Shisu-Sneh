import { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext"
import { useBaby } from "../../contexts/BabyContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { motion, AnimatePresence } from "motion/react";
import { Activity, ShieldCheck, CheckCircle2, BookOpen, Plus, Baby as BabyIcon, LogOut, Settings, Languages, X, User } from "lucide-react";
import { Overview } from "./Overview";
import { Vaccinations } from "./Vaccinations";
import { Milestones } from "./Milestones";
import { Feeding } from "./Feeding";
import { Profile as ProfileView } from "./Profile";
import { AddBabyModal } from "./AddBabyModal";
import { EditBabyModal } from "./EditBabyModal";
import { HomeSummary } from "./HomeSummary";

export function Dashboard() {
  const { profile, logout } = useAuth();
  const { babies, selectedBaby, setSelectedBaby, loading } = useBaby();
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('home');
  const [isAddBabyOpen, setIsAddBabyOpen] = useState(false);
  const [isEditBabyOpen, setIsEditBabyOpen] = useState(false);

  useEffect(() => {
    const handleOpenEdit = () => setIsEditBabyOpen(true);
    window.addEventListener('open-edit-baby', handleOpenEdit);
    return () => window.removeEventListener('open-edit-baby', handleOpenEdit);
  }, []);

  const TABS = [
    { id: 'home', label: t('home'), icon: BabyIcon, color: 'text-rose-500', bg: 'bg-rose-50' },
    { id: 'overview', label: t('growth'), icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'vaccinations', label: t('vaccines'), icon: ShieldCheck, color: 'text-violet-500', bg: 'bg-violet-50' },
    { id: 'milestones', label: t('milestones'), icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 'feeding', label: t('feeding'), icon: BookOpen, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'profile', label: t('profile'), icon: User, color: 'text-gray-900', bg: 'bg-gray-100' },
  ];

  if (loading || (babies.length > 0 && !selectedBaby)) return null;

  const renderContent = () => {
    if (activeTab === 'profile') return <ProfileView />;

    if (babies.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-stagger-fade">
          <div className="w-24 h-24 bg-rose-100 rounded-3xl flex items-center justify-center mb-6">
            <BabyIcon className="w-12 h-12 text-rose-500" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-gray-900 tracking-tight">{t('appName')}</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">{t('tagline')}</p>
          <button 
            onClick={() => setIsAddBabyOpen(true)}
            className="soft-button bg-gray-900 text-white flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> {t('addBaby')}
          </button>
        </div>
      );
    }

    switch (activeTab) {
      case 'home': return <HomeSummary setActiveTab={setActiveTab} />;
      case 'overview': return <Overview />;
      case 'vaccinations': return <Vaccinations />;
      case 'milestones': return <Milestones />;
      case 'feeding': return <Feeding />;
      default: return <HomeSummary setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-rose-50/10 flex flex-col pb-24 md:pb-0 md:pl-72">
      {/* Sidebar for Desktop */}
      <aside className="fixed left-0 top-0 bottom-0 w-72 bg-white border-r border-rose-100 hidden md:flex flex-col p-6 z-20">
        <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center">
            <BabyIcon className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">{t('appName')}</span>
        </div>

        <div className="mb-6 px-2">
          <button 
            onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
            className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-2xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Languages className="w-4 h-4 text-gray-400" />
            {language === 'en' ? 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ' : 'Switch to English'}
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 ${
                  isActive 
                    ? `${tab.bg} ${tab.color} font-bold shadow-sm` 
                    : 'text-gray-500 hover:bg-rose-50/50 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? tab.color : 'text-gray-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-rose-50 space-y-4">
          <div className="px-4 py-3 bg-gray-50 rounded-2xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-rose-200 flex items-center justify-center text-rose-700 font-bold overflow-hidden">
              {profile?.photoURL ? <img src={profile.photoURL} alt="" referrerPolicy="no-referrer" /> : profile?.displayName?.[0]}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">{profile?.displayName}</p>
              <p className="text-xs text-gray-400 truncate">{profile?.email}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm font-bold text-gray-500 hover:text-rose-500 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            {language === 'en' ? 'Sign Out' : 'ನಿರ್ಗಮಿಸಿ'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-5xl">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            {activeTab !== 'home' && babies.length > 0 && (
              <button 
                onClick={() => setActiveTab('home')}
                className="md:hidden w-10 h-10 bg-white border border-rose-100 rounded-xl flex items-center justify-center text-gray-500 shadow-sm"
              >
                <X className="w-5 h-5 opacity-40" />
              </button>
            )}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                {activeTab === 'home' ? `${t('namaste')}, ${profile?.displayName?.split(' ')[0] || 'Parent'}` : TABS.find(t => t.id === activeTab)?.label}
              </h1>
              {selectedBaby && (
                <p className="text-sm text-gray-500 tracking-wide font-medium">
                  {t('healthJourney', { name: selectedBaby.name })}
                </p>
              )}
            </div>
          </div>
          
          {babies.length > 0 && (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
                className="md:hidden w-10 h-10 bg-white border border-rose-100 rounded-xl flex items-center justify-center text-rose-500 shadow-sm"
              >
                <Languages className="w-5 h-5" />
              </button>
              
              <div className="hidden sm:flex items-center gap-1 bg-white border border-rose-100 rounded-2xl p-1 shadow-sm">
                {babies.slice(0, 3).map(baby => (
                  <div key={baby.id} className="group relative">
                    <button
                      onClick={() => setSelectedBaby(baby)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedBaby?.id === baby.id 
                          ? 'bg-rose-500 text-white shadow-md' 
                          : 'text-gray-400 hover:text-rose-500 hover:bg-rose-50'
                      }`}
                    >
                      {baby.name}
                    </button>
                    {selectedBaby?.id === baby.id && (
                      <button 
                        onClick={() => setIsEditBabyOpen(true)}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-gray-900 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Settings className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              
              {activeTab !== 'profile' && (
                <button 
                  onClick={() => setIsAddBabyOpen(true)}
                  className="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200"
                >
                  <Plus className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + language}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-rose-100 flex items-center justify-around p-4 md:hidden z-20">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 transition-all ${isActive ? tab.color : 'text-gray-400'}`}
            >
              <Icon className="w-6 h-6" />
              <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-0'}`}>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <AddBabyModal isOpen={isAddBabyOpen} onClose={() => setIsAddBabyOpen(false)} />
      {selectedBaby && (
        <EditBabyModal 
          isOpen={isEditBabyOpen} 
          onClose={() => setIsEditBabyOpen(false)} 
          baby={selectedBaby} 
        />
      )}
    </div>
  );
}
