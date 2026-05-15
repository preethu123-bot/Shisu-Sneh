import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { motion, AnimatePresence } from "motion/react";
import { Baby, LogIn, ShieldCheck, Heart, Sparkles, Mail, Lock, User, UserPlus, AlertCircle } from "lucide-react";

export function Login() {
  const { signIn, signUp } = useAuth();
  const { language } = useLanguage();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isSignUp) {
        if (!name) throw new Error(language === 'en' ? "Name is required" : "ಹೆಸರು ಅಗತ್ಯವಿದೆ");
        await signUp(email, password, name);
      } else {
        await signIn(email, password);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F9] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-100/50 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-3xl animate-pulse" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-8 relative z-10"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-white rounded-[2rem] shadow-xl shadow-rose-100 animate-float">
            <div className="p-3 bg-rose-500 rounded-2xl">
              <Baby className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">
              {language === 'en' ? 'BabyHealth' : 'ಮಗುವಿನ ಆರೋಗ್ಯ'}
              <span className="text-rose-500">.</span>
            </h1>
            <p className="text-gray-500 font-medium px-8 leading-relaxed">
              {language === 'en' 
                ? 'Your comprehensive guide to your baby\'s first-year health and development journey.' 
                : 'ನಿಮ್ಮ ಮಗುವಿನ ಮೊದಲ ವರ್ಷದ ಆರೋಗ್ಯ ಮತ್ತು ಅಭಿವೃದ್ಧಿಯ ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ.'}
            </p>
          </div>
        </div>

        <div className="soft-card p-1 items-center bg-white/50 backdrop-blur-xl border-white overflow-hidden shadow-2xl shadow-rose-100/50">
          <div className="p-8 bg-white rounded-[2rem]">
            <div className="flex bg-gray-50 p-1.5 rounded-2xl mb-8">
              <button 
                onClick={() => { setIsSignUp(false); setError(""); }}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${!isSignUp ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
              >
                {language === 'en' ? 'Sign In' : 'ಸೈನ್ ಇನ್'}
              </button>
              <button 
                onClick={() => { setIsSignUp(true); setError(""); }}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${isSignUp ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
              >
                {language === 'en' ? 'Create Account' : 'ಖಾತೆಯನ್ನು ರಚಿಸಿ'}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {isSignUp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                      {language === 'en' ? 'Full Name' : 'ಪೂರ್ಣ ಹೆಸರು'}
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-rose-500 transition-all font-medium"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                  {language === 'en' ? 'Email Address' : 'ಇಮೇಲ್ ವಿಳಾಸ'}
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-rose-500 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                  {language === 'en' ? 'Password' : 'ಪಾಸ್‌ವರ್ಡ್'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-rose-500 transition-all font-medium"
                  />
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 bg-rose-50 text-rose-500 rounded-xl text-xs font-bold border border-rose-100"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-gray-900 text-white rounded-2xl py-5 px-6 font-bold hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-gray-200 disabled:opacity-50 disabled:scale-100"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {isSignUp ? <UserPlus className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
                    {isSignUp 
                      ? (language === 'en' ? 'Create Account' : 'ಖಾತೆಯನ್ನು ರಚಿಸಿ')
                      : (language === 'en' ? 'Sign In' : 'ಸೈನ್ ಇನ್')}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center gap-2 text-rose-400 font-bold mb-4">
            <Heart className="w-4 h-4 fill-current" />
            <span className="text-xs uppercase tracking-widest">
              {language === 'en' ? 'Trusted by Parents' : 'ಪೋಷಕರಿಂದ ನಂಬಲ್ಪಟ್ಟಿದೆ'}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
