import React from 'react';
import { motion } from 'framer-motion';

const MenuCategoryTabs = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <div className="sticky top-0 z-40 w-full pt-4 pb-4 px-6 mb-12">
      <div className="w-fit max-w-full md:max-w-3xl lg:max-w-4xl mx-auto">
        <div className="bg-white/80 backdrop-blur-2xl border border-slate-200/50 py-2 px-4 rounded-[32px] shadow-[0_8px_40px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-1 justify-start md:justify-center overflow-x-auto md:overflow-x-hidden thin-scrollbar pb-1">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-6 py-3 rounded-[24px] text-sm font-bold tracking-tight transition-all duration-500 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="relative z-10">{category.name}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeTabPill"
                      className="absolute inset-0 gold-gradient shadow-[0_10px_20px_rgba(217,119,6,0.2)] rounded-[24px]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCategoryTabs;
