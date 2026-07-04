import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const categories = [
    { id: 'fruits-veg', name: 'Fruits & Veg', items: '4 items left', icon: 'eco', color: 'bg-primary-fixed', iconColor: 'text-primary' },
    { id: 'dairy-eggs', name: 'Dairy & Eggs', items: '2 items left', icon: 'egg_alt', color: 'bg-primary-fixed', iconColor: 'text-primary' },
    { id: 'meat', name: 'Meat & Poultry', items: 'All items collected', icon: 'lunch_dining', color: 'bg-surface-container', iconColor: 'text-outline', opacity: 'opacity-70' },
    { id: 'household', name: 'Household', items: '1 item left', icon: 'cleaning_services', color: 'bg-primary-fixed', iconColor: 'text-primary' },
  ];

  const frequents = [
    { name: 'Bread', icon: 'bakery_dining', bg: 'bg-primary-container', text: 'text-white', iconBg: 'bg-white/20' },
    { name: 'Milk', icon: 'local_drink', bg: 'bg-white', text: 'text-on-surface-variant', iconBg: 'bg-surface-container-low' },
    { name: 'Eggs', icon: 'egg', bg: 'bg-white', text: 'text-on-surface-variant', iconBg: 'bg-surface-container-low' },
    { name: 'Coffee', icon: 'coffee', bg: 'bg-white', text: 'text-on-surface-variant', iconBg: 'bg-surface-container-low' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-background pb-32">
      <header className="px-margin-mobile pt-10 pb-4 bg-background/80 backdrop-blur-md sticky top-0 z-40 flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <h1 className="text-[28px] font-bold text-on-background leading-tight">Home</h1>
          <button className="flex items-center gap-1.5 px-3 py-1 bg-surface-container-low rounded-full border border-outline/10 w-fit active:scale-95">
            <span className="material-symbols-outlined text-[16px] text-primary">sort</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Sort list</span>
          </button>
        </div>
        <div className="flex items-center gap-3 pt-2">
          <button className="material-symbols-outlined text-on-surface-variant">notifications</button>
          <button className="material-symbols-outlined text-on-surface-variant">person_add</button>
          <button className="material-symbols-outlined text-on-surface-variant">more_vert</button>
        </div>
      </header>

      <main className="px-margin-mobile mt-4 space-y-8 overflow-y-auto no-scrollbar">
        <section>
          <h2 className="text-[20px] font-semibold text-on-background mb-4">Frequent</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-margin-mobile px-margin-mobile pb-4">
            {frequents.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`min-w-[110px] aspect-square flex flex-col items-center justify-center gap-3 rounded-[24px] shadow-sm cursor-pointer border border-outline/5 ${item.bg}`}
              >
                <div className={`w-12 h-12 flex items-center justify-center rounded-full ${item.iconBg}`}>
                  <span className={`material-symbols-outlined text-[28px] ${item.text === 'text-white' ? 'text-white' : 'text-primary'}`}>
                    {item.icon}
                  </span>
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-widest ${item.text}`}>{item.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-semibold text-on-background">Shopping List</h2>
          <div className="space-y-3">
            {categories.map((cat, i) => (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/category/${cat.id}`)}
                className={`flex items-center justify-between p-5 bg-white rounded-[24px] border border-outline/5 shadow-sm cursor-pointer ${cat.opacity || ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center ${cat.color}`}>
                    <span className={`material-symbols-outlined ${cat.iconColor}`}>{cat.icon}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[16px] font-medium text-on-background">{cat.name}</span>
                    <span className="text-[14px] text-on-surface-variant">{cat.items}</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center justify-center py-12 opacity-30">
          <div className="w-40 h-40 rounded-full bg-surface-container-highest flex items-center justify-center">
            <span className="material-symbols-outlined text-[64px] text-primary font-light">kitchen</span>
          </div>
          <p className="mt-6 text-[14px] text-on-surface-variant text-center italic font-light">Smart organization for a modern kitchen</p>
        </section>
      </main>

      <div className="fixed bottom-[88px] left-0 w-full px-margin-mobile z-40 max-w-[430px] mx-auto right-0">
        <div className="relative flex items-center bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-full p-2 pr-4 border border-outline/5">
          <div className="absolute -top-16 right-0">
            <button className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform hover:opacity-90">
              <span className="material-symbols-outlined text-[32px]">add</span>
            </button>
          </div>
          <div className="flex items-center gap-3 pl-4 flex-1">
            <span className="material-symbols-outlined text-primary">mic</span>
            <input 
              type="text" 
              placeholder="I need..." 
              className="bg-transparent border-none focus:outline-none focus:ring-0 text-on-background text-[16px] w-full placeholder:text-outline-variant"
            />
          </div>
          <button className="material-symbols-outlined text-primary">search</button>
        </div>
      </div>
    </div>
  );
}
