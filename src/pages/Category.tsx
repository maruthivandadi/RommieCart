import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Category() {
  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState<Record<string, boolean>>({
    Broccoli: true,
    Grapes: true,
  });

  const toggleItem = (name: string) => {
    setSelectedItems(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const items = [
    { name: 'Apples', icon: 'apps' },
    { name: 'Broccoli', icon: 'eco', isMaterialIcon: true },
    { name: 'Carrots', icon: 'nutrition' },
    { name: 'Cucumber', icon: 'water_full' },
    { name: 'Grapes', icon: 'fiber_manual_record', isMaterialIcon: true },
    { name: 'Lemons', icon: 'breakfast_dining' },
    { name: 'Potatoes', icon: 'bakery_dining' },
    { name: 'Spinach', icon: 'restaurant' },
    { name: 'Tomatoes', icon: 'egg' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-background pb-32">
      <header className="px-margin-mobile pt-10 pb-4 bg-background/80 backdrop-blur-md sticky top-0 z-40 flex justify-between items-center border-b border-outline-variant/20">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-on-surface active:scale-95">arrow_back</button>
          <h1 className="text-[24px] font-semibold text-primary">Fruits & Veg</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant/50">
          <span className="material-symbols-outlined text-primary">nutrition</span>
        </div>
      </header>

      <main className="px-margin-mobile mt-6 space-y-6 overflow-y-auto no-scrollbar">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-full h-40 rounded-[20px] overflow-hidden shadow-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent z-10"></div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWuDTOJacbFESv140nc8nDPazqWLWgWF_EH6nN1op1yGqKVlv-rbCuIlv971bz-7Cr7TrrHYg--SYGgVQuKVMZBDGj7sccrBpUYgiP656OjRnRULXZUI48BsOU1n1Xyji421k6E8tB9ar_3j3P1GmAVi7K8GNqCMnFE25gkNpHXyi24hUez65VD-Fqsq1ksErDL32n36QvF1T68-zmAasyhtnqtCKizr0i9vK-TAFV5-WrAwJLPfVSxt0yyEO3fyUt2WztQF9nxwo" 
            className="w-full h-full object-cover" 
            alt="Hero"
          />
          <div className="absolute bottom-4 left-4 z-20">
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-primary-fixed mb-1 opacity-90">Selected Category</p>
            <h2 className="text-[24px] font-bold text-on-primary-fixed leading-tight">The Fresh Market</h2>
          </div>
        </motion.div>

        <div className="flex justify-between items-center">
          <h3 className="text-[18px] font-semibold text-on-surface">From A-Z</h3>
          <span className="material-symbols-outlined text-outline">sort_by_alpha</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {items.map((item, i) => {
            const isSelected = selectedItems[item.name];
            return (
              <motion.button 
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => toggleItem(item.name)}
                className={`relative flex flex-col items-center justify-center aspect-square rounded-[16px] transition-all active:scale-95 ${
                  isSelected 
                    ? 'bg-primary-container/10 border-2 border-primary shadow-sm' 
                    : 'bg-surface-container-low border border-outline-variant/50'
                }`}
              >
                <div className={`mb-2 ${isSelected ? 'text-primary' : 'text-on-surface-variant'}`}>
                  <span className={`material-symbols-outlined text-[28px] ${isSelected ? 'fill' : ''}`}>
                    {item.icon}
                  </span>
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-widest ${isSelected ? 'text-primary' : 'text-on-surface-variant'}`}>
                  {item.name}
                </span>
                
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <span className="material-symbols-outlined text-[16px] text-primary fill">check_circle</span>
                  </div>
                )}
              </motion.button>
            )
          })}
        </div>
      </main>
    </div>
  );
}
