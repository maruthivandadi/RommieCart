import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-background pb-32">
      <header className="px-margin-mobile pt-10 pb-4 bg-background/95 backdrop-blur-md sticky top-0 z-40 flex justify-between items-center transition-all">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[28px] text-primary">kitchen</span>
          <h1 className="text-[24px] font-semibold text-on-surface">Hi, {user?.displayName?.split(' ')[0] || 'User'}</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors">
          <span className="material-symbols-outlined text-on-surface">notifications</span>
        </button>
      </header>

      <main className="px-margin-mobile mt-4 space-y-8 overflow-y-auto no-scrollbar">
        <section className="flex flex-col items-center py-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-surface-container-highest ring-8 ring-surface-container-low">
              <img 
                src={user?.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuCXsredsBwe8MVKEDT15_l2mjKwLtYnnNrnzQ8P3Ea-MLDfymv05TOXBQ1mPx8tQ4HbKxiOdjAfFDfmW6_WjayFG_YdPD4uMYzgKYMgvlnnzpSr44B3Jg0NK6MsAqoibLR3pOIuNNNlg6gLgbYidYtng0m1Evz4HkIgn1wzbYiXeAtssIxsqBL5xzchAXfp_Lx8gl9ENLatd2zl9BPbqqTxp39_5r2neyZZS02PI4wJYrL3GCdMjix7QYRaML-IupMp1FLEVBKjShY"} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-md active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[16px]">edit</span>
            </button>
          </motion.div>
          <div className="mt-6 text-center">
            <h2 className="text-[24px] font-semibold text-on-surface leading-tight">{user?.displayName || 'User'}</h2>
            <p className="text-[16px] text-on-surface-variant">{user?.email}</p>
          </div>
        </section>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full"
        >
          <div className="bg-secondary-container/20 rounded-2xl p-6 relative overflow-hidden border border-secondary-container/30">
            <div className="relative z-10 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary fill">favorite</span>
                <span className="text-[12px] font-bold text-secondary uppercase tracking-widest">Recommendation</span>
              </div>
              <p className="text-[18px] text-on-secondary-container font-medium leading-snug max-w-[80%] mt-1">
                Help your friends shop smarter & save time.
              </p>
              <button className="mt-4 self-start px-6 py-2 bg-secondary text-white rounded-full text-[14px] font-semibold tracking-wider hover:opacity-90 active:scale-95 transition-all">
                SHARE APP
              </button>
            </div>
            <span className="material-symbols-outlined absolute -right-6 top-1/2 -translate-y-1/2 text-secondary/10 text-[120px] -rotate-12 pointer-events-none fill">heart_plus</span>
          </div>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 pb-12"
        >
          <h3 className="text-[12px] font-bold text-on-surface-variant tracking-widest uppercase px-1">Settings</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-surface-container-low py-6 rounded-2xl flex flex-col items-center gap-3 hover:bg-surface-container transition-colors shadow-sm active:scale-[0.98]">
              <span className="material-symbols-outlined text-[28px] text-primary">palette</span>
              <span className="text-[16px] font-medium text-on-surface">Appearance</span>
            </button>
            <button className="bg-surface-container-low py-6 rounded-2xl flex flex-col items-center gap-3 hover:bg-surface-container transition-colors shadow-sm active:scale-[0.98]">
              <span className="material-symbols-outlined text-[28px] text-primary">dark_mode</span>
              <span className="text-[16px] font-medium text-on-surface">Theme</span>
            </button>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden mt-4">
            <div className="divide-y divide-outline-variant/20">
              {['List settings', 'More settings', 'Help & Feedback'].map((item, i) => (
                <button key={i} className="w-full px-6 py-5 flex items-center justify-between hover:bg-surface-container-low transition-colors group">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">
                      {i === 0 ? 'settings' : i === 1 ? 'more_horiz' : 'help'}
                    </span>
                    <span className="text-[16px] text-on-surface">{item}</span>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleSignOut}
            className="w-full mt-8 py-5 flex items-center justify-center gap-3 text-error hover:bg-error/5 rounded-2xl transition-colors font-semibold uppercase tracking-widest text-[12px]"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            Log Out
          </button>
        </motion.section>
      </main>
    </div>
  );
}
