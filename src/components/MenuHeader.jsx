import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Star } from 'lucide-react';

const MenuHeader = ({ restaurant }) => {
  return (
    <header className="relative w-full h-auto min-h-[300px] md:h-[40vh] md:min-h-[350px] flex items-end pt-12 pb-6 md:pt-0 md:pb-0">
      {/* Banner with Ken Burns Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={restaurant.banner} 
          alt={restaurant.name}
          className="w-full h-full object-cover brightness-[0.8]"
        />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
      </div>

      {/* Content Container */}
      <div className="relative z-30 w-full max-w-6xl mx-auto px-6 pb-6 md:pb-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-col items-center text-center md:text-left md:items-end md:flex-row gap-5 md:gap-7"
        >
          {/* Circular Logo with Gold Ring */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-amber-600 to-yellow-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-white">
              <img 
                src={restaurant.logo} 
                alt="Logo" 
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&q=80&w=200&h=200"; }}
                className="w-full h-full object-contain p-2 transform transition-transform duration-700 group-hover:scale-110" 
              />
            </div>
          </div>

          <div className="flex-1 pb-1">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-center md:justify-start gap-2 mb-2"
            >
              <div className="flex gap-0.5 text-amber-500">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-white/70 text-[10px] sm:text-xs font-semibold tracking-widest uppercase">Premium Dining</span>
            </motion.div>

            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-2 sm:mb-4 leading-tight drop-shadow-2xl">
              {restaurant.name}
            </h1>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 mt-3 sm:mt-5">
              {[
                { icon: MapPin, text: restaurant.location },
                { icon: Clock, text: restaurant.timing },
                { icon: Phone, text: restaurant.phone }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/20 transition-all duration-300"
                >
                  <item.icon size={16} className="text-amber-400" />
                  <span className="text-white text-sm font-medium tracking-wide">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default MenuHeader;
