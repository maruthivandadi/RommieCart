import { motion } from 'motion/react';

export default function Meals() {
  return (
    <div className="flex-1 flex flex-col bg-background pb-32">
      <header className="px-margin-mobile pt-10 pb-4 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <h1 className="text-[28px] font-bold text-on-background leading-tight">Inspiration</h1>
      </header>

      <main className="px-margin-mobile mt-4 space-y-8 overflow-y-auto no-scrollbar">
        <div className="flex gap-2 pb-4">
          <button className="px-5 py-1.5 bg-primary-container text-white rounded-full text-[12px] font-bold tracking-widest uppercase shadow-sm">All</button>
          <button className="px-5 py-1.5 bg-transparent border border-outline-variant text-on-surface-variant rounded-full text-[12px] font-bold tracking-widest uppercase">My Recipes</button>
          <button className="px-5 py-1.5 bg-transparent border border-outline-variant text-on-surface-variant rounded-full text-[12px] font-bold tracking-widest uppercase">Trending</button>
        </div>

        {[
          { name: 'Summer Green Goddess Bowl', chef: 'Chef Marcus Rivera', likes: '1.2k', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQ-W-vXn6VzN_4_jQYh11aO25bC7X5E1e0g37wH4L8s172hP2uK81m_X20QnF9_N_4M4oQ0V5V1e83k48k_7R9n5tJ3o_R0M1J6Y3tG-mH4N330b6J9l5tM4xR6-aZ8j6T7R0O1T4qK5xV' },
          { name: '20-Minute Honey Glazed Salmon', chef: 'Elena Vance', likes: '854', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-8O0w20c02l_Q1o8T9J5jR5vF6g2bF3b821P9s5nK2t5rX4zZ_D9uH0yR3gI6k1G8oG5rV9vS0lP6sL7yL5qM9mP1rQ_Y5O8W0cZ2fE8cO_mB_aG8qF8_K9rU6zD5gA2uS6sZ_Y' },
          { name: 'One-Pot Mediterranean Pasta', chef: 'Organic Kitchen', likes: '2.4k', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2v_Q3c60l5z9s6Z0m_G7pD4gO3mN4sB9cQ9aR2vE1q_H4tZ9wZ6kY9mY0tS7mP2oZ1xQ_mU3hZ11gI5tM_uF2hP1xM6tO_mH8b_R4sA2zG_K7wZ4wG4mP5pX9qZ_I6_A8_M_O' }
        ].map((recipe, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden relative shadow-md">
              <img src={recipe.img} alt={recipe.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                <span className="material-symbols-outlined text-[16px] text-secondary fill">favorite</span>
                <span className="text-[12px] font-bold text-on-surface">{recipe.likes}</span>
              </div>
            </div>
            
            <div className="mt-6 text-center w-full">
              <p className="text-[10px] font-bold tracking-[0.15em] text-on-surface-variant uppercase mb-2">{recipe.chef}</p>
              <h3 className="text-[20px] font-medium text-on-surface leading-tight px-4">{recipe.name}</h3>
              
              <div className="flex justify-center items-center gap-6 mt-6 pb-8 border-b border-outline-variant/30 w-full max-w-[80%] mx-auto">
                <button className="text-[10px] font-bold tracking-widest uppercase text-on-surface border-b border-on-surface pb-0.5">
                  See Recipe
                </button>
                <button className="bg-primary-container text-white px-6 py-2.5 rounded-full flex items-center gap-2 hover:bg-primary transition-colors active:scale-95 shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  <span className="text-[12px] font-bold tracking-widest uppercase">Add Items</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </main>
    </div>
  );
}
