import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const { signInWithGoogle, user } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      navigate('/rooms');
    }
  }, [user, navigate]);

  const handleGoogleLogin = async () => {
    try {
      setError(null);
      await signInWithGoogle();
      // the useEffect will redirect when user state changes
    } catch (e: any) {
      if (e.code === 'auth/popup-closed-by-user') {
        // User closed the popup, don't show an error
        return;
      }
      setError(e.message || 'Failed to login');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-margin-mobile bg-surface-container-low relative h-[100dvh] overflow-hidden py-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-4 sm:mb-6 shrink-0"
      >
        <div className="flex justify-center items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-[32px] sm:text-[36px] text-primary">kitchen</span>
        </div>
        <h1 className="text-[28px] sm:text-[32px] font-bold text-on-surface tracking-tight">RommieCart</h1>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-surface-container-lowest p-5 sm:p-8 rounded-3xl shadow-xl flex flex-col items-center shrink-0 max-h-full overflow-y-auto no-scrollbar"
      >
        <div className="flex w-full bg-surface-container-low rounded-full p-1 mb-4 sm:mb-6">
          <button 
            onClick={() => setMode('login')}
            className={`flex-1 py-2 sm:py-3 text-[13px] sm:text-button rounded-full transition-colors ${mode === 'login' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setMode('signup')}
            className={`flex-1 py-2 sm:py-3 text-[13px] sm:text-button rounded-full transition-colors ${mode === 'signup' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant'}`}
          >
            Sign Up
          </button>
        </div>

        <div className="w-full space-y-3 sm:space-y-5">
          <div className="space-y-1.5 sm:space-y-2">
            <label className="text-[11px] sm:text-[12px] font-semibold tracking-widest text-on-surface-variant uppercase">Email Address</label>
            <div className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-2 sm:py-3 focus-within:border-primary transition-colors">
              <input type="email" placeholder="alex@valley.com" className="w-full bg-transparent outline-none text-[14px] sm:text-body-lg" />
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[11px] sm:text-[12px] font-semibold tracking-widest text-on-surface-variant uppercase">Password</label>
              {mode === 'login' && <span className="text-[11px] sm:text-[12px] font-semibold tracking-widest text-on-surface-variant uppercase cursor-pointer">Forgot?</span>}
            </div>
            <div className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-xl px-4 py-2 sm:py-3 flex items-center focus-within:border-primary transition-colors">
              <input type="password" placeholder="••••••••" className="w-full bg-transparent outline-none text-[14px] sm:text-body-lg tracking-widest" />
              <button className="material-symbols-outlined text-outline text-[20px] sm:text-[24px]">visibility</button>
            </div>
          </div>

          <button 
            onClick={() => navigate('/rooms')}
            className="w-full bg-primary text-on-primary py-3 sm:py-4 rounded-xl text-[13px] sm:text-button mt-2 sm:mt-4 hover:opacity-90 transition-opacity active:scale-[0.98]"
          >
            {mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </div>

        <div className="w-full flex items-center gap-4 my-4 sm:my-6">
          <div className="h-px bg-outline-variant/30 flex-1"></div>
          <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Or continue with</span>
          <div className="h-px bg-outline-variant/30 flex-1"></div>
        </div>

        {error && (
          <div className="w-full text-center text-error text-sm mb-4">
            {error}
          </div>
        )}

        <div className="flex w-full gap-3 sm:gap-4">
          <button 
            onClick={handleGoogleLogin}
            className="flex-1 py-2.5 sm:py-3 border border-outline-variant/50 rounded-xl flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-[13px] sm:text-button">Google</span>
          </button>
          <button 
            onClick={() => setError("Apple Sign-In is not configured yet. Please use Google.")}
            className="flex-1 py-2.5 sm:py-3 border border-outline-variant/50 rounded-xl flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.6 15.47C15.6 18.06 17.84 19 17.85 19C17.83 19.06 17.5 20.25 16.66 21.46C15.93 22.5 15.17 23.54 14.04 23.57C12.93 23.6 12.57 22.92 11.3 22.92C10.02 22.92 9.6 23.57 8.57 23.6C7.45 23.63 6.57 22.46 5.82 21.39C4.3 19.18 3.16 15.43 3.94 12.83C4.33 11.54 5.5 10.66 6.8 10.64C7.88 10.62 8.88 11.37 9.54 11.37C10.19 11.37 11.38 10.45 12.65 10.43C13.18 10.41 14.65 10.47 15.6 11.86C15.52 11.91 13.88 12.87 13.88 14.77C13.88 17 15.82 17.75 15.85 17.77C15.83 17.82 15.72 17.06 15.6 15.47ZM11.23 8.3C11.83 7.57 12.23 6.58 12.12 5.6C11.26 5.63 10.23 6.17 9.61 6.91C9.07 7.56 8.59 8.58 8.72 9.54C9.69 9.61 10.63 9.04 11.23 8.3Z"/>
            </svg>
            <span className="text-[13px] sm:text-button">Apple</span>
          </button>
        </div>

        <div className="mt-4 sm:mt-6 text-center text-[13px] sm:text-body-md text-on-surface-variant">
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="font-semibold text-on-surface">
            {mode === 'login' ? 'Create an account' : 'Login here'}
          </button>
        </div>
      </motion.div>

      <div className="absolute bottom-4 left-0 w-full text-center text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-outline">
        © 2026 RommieCart • Designed for Mindful Living
      </div>
    </div>
  );
}
