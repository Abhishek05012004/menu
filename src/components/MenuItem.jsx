import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award } from 'lucide-react';

const MenuItem = ({ item }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
      className="group premium-card flex flex-col h-full overflow-hidden cursor-pointer"
    >
      {/* Visual Container */}
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Overlays */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Status Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {item.special && (
            <div className="flex items-center gap-1.5 gold-gradient text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg border border-white/20 uppercase tracking-widest">
              <Award size={12} /> Special
            </div>
          )}
        </div>

        {item.dietary && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full p-2 shadow-lg border border-slate-100">
            <div className={`w-4 h-4 border-2 ${item.dietary.includes('Vegetarian') ? 'border-green-600' : 'border-red-600'} flex items-center justify-center p-0.5`}>
               <div className={`w-full h-full ${item.dietary.includes('Vegetarian') ? 'bg-green-600' : 'bg-red-600'} rounded-full`} />
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col p-6">
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="font-playfair text-2xl font-bold text-slate-800 leading-tight group-hover:text-amber-700 transition-colors duration-300">
            {item.name}
          </h3>
          <div className="flex flex-col items-end">
            <span className="font-inter text-xl font-black text-slate-900">
              ₹{item.price}
            </span>
          </div>
        </div>
        
        <p className="font-inter text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
          {item.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2">
          {item.dietary && item.dietary.map(d => (
            <span key={d} className="text-[9px] uppercase tracking-widest font-black px-3 py-1 bg-slate-50 text-slate-400 rounded-lg border border-slate-100 group-hover:bg-amber-50 group-hover:text-amber-600 group-hover:border-amber-100 transition-colors duration-500">
              {d}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default MenuItem;
