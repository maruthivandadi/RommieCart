import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export default function Rooms() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="flex-1 flex flex-col bg-background overflow-y-auto no-scrollbar pb-32">
      <header className="px-margin-mobile pt-12 pb-6 flex justify-between items-center bg-surface/80 backdrop-blur-md sticky top-0 z-40">
        <button className="material-symbols-outlined text-on-surface">menu</button>
        <h1 className="text-[24px] font-semibold text-on-surface text-center flex-1">RommieCart</h1>
        <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container border border-outline-variant/30">
          <img src={user?.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuCXsredsBwe8MVKEDT15_l2mjKwLtYnnNrnzQ8P3Ea-MLDfymv05TOXBQ1mPx8tQ4HbKxiOdjAfFDfmW6_WjayFG_YdPD4uMYzgKYMgvlnnzpSr44B3Jg0NK6MsAqoibLR3pOIuNNNlg6gLgbYidYtng0m1Evz4HkIgn1wzbYiXeAtssIxsqBL5xzchAXfp_Lx8gl9ENLatd2zl9BPbqqTxp39_5r2neyZZS02PI4wJYrL3GCdMjix7QYRaML-IupMp1FLEVBKjShY"} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className="px-margin-mobile flex-1 space-y-12">
        <section className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[32px] leading-tight font-bold text-on-surface mb-4"
          >
            Your Kitchen<br/>Community
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-body-md text-on-surface-variant max-w-sm mx-auto"
          >
            Collaborate on lists, share recipes, and plan meals together. Create a sanctuary for your household's culinary journey.
          </motion.p>
        </section>

        <section className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/20 relative overflow-hidden cursor-pointer"
            onClick={() => navigate('/home')}
          >
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-on-primary">add_home</span>
            </div>
            <h3 className="text-[20px] font-semibold text-on-surface mb-2">Create a New Room</h3>
            <p className="text-body-md text-on-surface-variant max-w-[80%] mb-6">
              Start a fresh space for your family, roommates, or dinner club to begin planning.
            </p>
            <div className="flex items-center text-[11px] font-bold tracking-widest text-on-surface uppercase">
              Get Started <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/20 rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-secondary-fixed/50 rounded-3xl p-6 relative overflow-hidden cursor-pointer"
          >
            <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-on-secondary">vpn_key</span>
            </div>
            <h3 className="text-[20px] font-semibold text-on-surface mb-2">Join with Code</h3>
            <p className="text-body-md text-on-surface-variant max-w-[80%] mb-6">
              Already have an invitation? Enter the unique kitchen code to step into the room.
            </p>
            <div className="flex items-center text-[11px] font-bold tracking-widest text-on-surface uppercase">
              Enter Code <span className="material-symbols-outlined text-[16px] ml-1">link</span>
            </div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-secondary-fixed-dim/50 rounded-tl-full -mr-12 -mb-12 pointer-events-none"></div>
          </motion.div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-[20px] font-semibold text-on-surface">Recent Rooms</h3>
            <span className="text-[12px] font-bold uppercase tracking-widest text-on-surface-variant cursor-pointer">View All</span>
          </div>

          {[
            { name: 'Green Valley Room', active: 'Last active 2 hours ago', meta: '14 items needed', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWuDTOJacbFESv140nc8nDPazqWLWgWF_EH6nN1op1yGqKVlv-rbCuIlv971bz-7Cr7TrrHYg--SYGgVQuKVMZBDGj7sccrBpUYgiP656OjRnRULXZUI48BsOU1n1Xyji421k6E8tB9ar_3j3P1GmAVi7K8GNqCMnFE25gkNpHXyi24hUez65VD-Fqsq1ksErDL32n36QvF1T68-zmAasyhtnqtCKizr0i9vK-TAFV5-WrAwJLPfVSxt0yyEO3fyUt2WztQF9nxwo' },
            { name: 'Main Pantry', active: 'Last active yesterday', meta: '42 items total', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXsredsBwe8MVKEDT15_l2mjKwLtYnnNrnzQ8P3Ea-MLDfymv05TOXBQ1mPx8tQ4HbKxiOdjAfFDfmW6_WjayFG_YdPD4uMYzgKYMgvlnnzpSr44B3Jg0NK6MsAqoibLR3pOIuNNNlg6gLgbYidYtng0m1Evz4HkIgn1wzbYiXeAtssIxsqBL5xzchAXfp_Lx8gl9ENLatd2zl9BPbqqTxp39_5r2neyZZS02PI4wJYrL3GCdMjix7QYRaML-IupMp1FLEVBKjShY' }
          ].map((room, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="bg-surface-container-low rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container transition-colors"
              onClick={() => navigate('/home')}
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container">
                <img src={room.img} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="text-body-lg font-semibold text-on-surface leading-tight mb-1">{room.name}</h4>
                <p className="text-[12px] text-on-surface-variant mb-1">{room.active}</p>
                <p className="text-[12px] text-on-surface-variant font-medium">• {room.meta}</p>
              </div>
              <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
            </motion.div>
          ))}
        </section>
      </main>
      
      <div className="fixed bottom-24 right-6 z-50">
        <button className="w-14 h-14 bg-primary text-white rounded-2xl shadow-lg flex items-center justify-center active:scale-95 transition-transform hover:opacity-90">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>
    </div>
  );
}
