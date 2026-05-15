
import { useState, FormEvent } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { motion } from "motion/react";
import { User, Mail, Phone, MapPin, Edit3, Save, X, AlertCircle } from "lucide-react";

export function Profile() {
  const { profile, updateUserProfile } = useAuth();
  const { t, language } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: profile?.displayName || "",
    phoneNumber: profile?.phoneNumber || "",
    address: profile?.address || "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!profile) return null;

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      await updateUserProfile(formData);
      setIsEditing(false);
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-stagger-fade">
      <div className="soft-card bg-gray-900 text-white border-0 p-10 shadow-2xl shadow-gray-200">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative group">
            <div className="w-32 h-32 bg-rose-500 rounded-[2.5rem] flex items-center justify-center border-4 border-white/10">
              <User className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <div className="text-center md:text-left space-y-2 flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">{profile.displayName || "Parent"}</h2>
                <p className="opacity-60 flex items-center justify-center md:justify-start gap-2 font-medium">
                  <Mail className="w-4 h-4" /> {profile.email}
                </p>
              </div>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="soft-button bg-white/10 text-white border-white/10 hover:bg-white/20 self-center md:self-auto"
              >
                {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                {isEditing ? t('back') : t('editProfile')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="space-y-8">
          <div className="soft-card p-8 bg-white">
            <div className="flex items-center gap-3 mb-8">
              <User className="w-6 h-6 text-rose-500" />
              <h3 className="text-lg font-bold text-gray-900">Profile Details</h3>
            </div>
            
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">{language === 'en' ? 'Full Name' : 'ಪೂರ್ಣ ಹೆಸರು'}</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        className="soft-input pl-12"
                        value={formData.displayName}
                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">{t('phoneNumber')}</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        className="soft-input pl-12"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        placeholder="+91 99999 99999"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">{t('address')}</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 w-4 h-4 text-gray-400" />
                    <textarea 
                      className="soft-input pl-12 py-4 h-32 resize-none"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Enter your full address"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 p-4 bg-rose-50 text-rose-600 rounded-2xl text-sm font-medium">
                    <AlertCircle className="w-4 h-4" /> {error}
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={isSaving}
                  className="bg-gray-900 text-white w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> {t('saveChanges')}</>}
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <User className="w-3 h-3" /> {language === 'en' ? 'Full Name' : 'ಪೂರ್ಣ ಹೆಸರು'}
                    </p>
                    <p className="font-bold text-gray-700">{profile.displayName || "Not provided"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Phone className="w-3 h-3" /> {t('phoneNumber')}
                    </p>
                    <p className="font-bold text-gray-700">{profile.phoneNumber || "Not provided"}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Mail className="w-3 h-3" /> {language === 'en' ? 'Email Address' : 'ಇಮೇಲ್ ವಿಳಾಸ'}
                    </p>
                    <p className="font-bold text-gray-700">{profile.email}</p>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <MapPin className="w-3 h-3" /> {t('address')}
                  </p>
                  <p className="font-bold text-gray-700 whitespace-pre-wrap">{profile.address || "Not provided"}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}