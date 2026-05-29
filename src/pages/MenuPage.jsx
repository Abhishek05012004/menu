import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import menuData from '../data/menu.json';
import MenuHeader from '../components/MenuHeader';
import MenuCategoryTabs from '../components/MenuCategoryTabs';
import MenuItem from '../components/MenuItem';
import { Utensils, Sparkles, ChefHat, Search, Filter, XCircle, ArrowRight, Store } from 'lucide-react';

const MenuPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [restaurant, setRestaurant] = useState(() => {
    return menuData.restaurants.find(r => r.id === id) || menuData.restaurants[0];
  });
  const [activeCategory, setActiveCategory] = useState(() => {
    const found = menuData.restaurants.find(r => r.id === id) || menuData.restaurants[0];
    const categoryParam = new URLSearchParams(window.location.search).get('category');
    if (found && categoryParam && found.categories.some(c => c.id === categoryParam)) {
      return categoryParam;
    }
    return found ? found.categories[0].id : null;
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('All'); // All, Veg, Non-Veg
  const [waiterStatus, setWaiterStatus] = useState('idle'); // idle, calling, active
  const [tableNumber, setTableNumber] = useState('');
  const [showTableModal, setShowTableModal] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setSearchQuery('');
    setSearchParams({ category: catId });
  };

  useEffect(() => {
    const found = menuData.restaurants.find(r => r.id === id) || menuData.restaurants[0];
    setRestaurant(found);

    if (found) {
      const categoryParam = searchParams.get('category');
      if (categoryParam && found.categories.some(c => c.id === categoryParam)) {
        setActiveCategory(categoryParam);
      } else {
        setActiveCategory(found.categories[0].id);
        setSearchParams({ category: found.categories[0].id });
      }
    }

    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  const allItems = useMemo(() => {
    if (!restaurant) return [];
    return restaurant.categories.flatMap(c => c.items.map(item => ({ ...item, categoryName: c.name })));
  }, [restaurant]);

  const filteredItems = useMemo(() => {
    if (!restaurant) return [];

    let items = [];
    if (searchQuery) {
      // Search: match if any word in the name starts with the query
      items = allItems.filter(item => {
        const words = item.name.toLowerCase().split(' ');
        return words.some(word => word.startsWith(searchQuery.toLowerCase()));
      });
    } else {
      // Filter by category
      const cat = restaurant.categories.find(c => c.id === activeCategory);
      items = cat ? cat.items : [];
    }

    // Apply dietary filter
    if (dietaryFilter === 'Veg') {
      items = items.filter(item => item.dietary.includes('Vegetarian'));
    } else if (dietaryFilter === 'Non-Veg') {
      items = items.filter(item => !item.dietary.includes('Vegetarian'));
    }

    return items;
  }, [restaurant, activeCategory, searchQuery, dietaryFilter, allItems]);

  if (!restaurant && !loading) return <div className="text-center py-20">Menu not found</div>;

  const activeCategoryData = restaurant?.categories.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-[#FCFAF7] selection:bg-amber-100 relative">
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#FCFAF7]"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="mb-6 inline-block"
              >
                <ChefHat size={48} className="text-amber-600" />
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-playfair text-xl italic text-slate-800"
              >
                Preparing {restaurant ? `the ${restaurant.name}` : 'your'} Experience...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 gold-gradient z-[60] origin-left"
        style={{ scaleX }}
      />

      {restaurant && <MenuHeader restaurant={restaurant} />}

      {/* Search & Filters Section */}
      <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-50">
        <div className="bg-white rounded-3xl shadow-xl p-4 md:p-6 mb-8 border border-slate-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 md:flex-[1.5] group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-600 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search for something delicious..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-amber-500/20 outline-none font-inter text-slate-800 placeholder:text-slate-400"
            />
          </div>

          <div className="flex bg-slate-50 p-1 rounded-2xl gap-1 flex-shrink-0">
            {['All', 'Veg', 'Non-Veg'].map((type) => (
              <button
                key={type}
                onClick={() => setDietaryFilter(type)}
                className={`relative px-4 md:px-6 py-2 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-colors duration-300 whitespace-nowrap cursor-pointer z-10 ${dietaryFilter === type ? 'text-amber-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
              >
                <span className="relative z-20">{type}</span>
                {dietaryFilter === type && (
                  <motion.div
                    layoutId="dietaryPill"
                    className="absolute inset-0 bg-white shadow-sm rounded-xl border border-slate-100 z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <MenuCategoryTabs
        categories={restaurant.categories}
        activeCategory={activeCategory}
        setActiveCategory={handleCategoryChange}
      />

      <main className="max-w-6xl mx-auto px-6 pb-32 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${searchQuery}-${dietaryFilter}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {searchQuery ? (
              <div className="mb-12">
                <p className="text-slate-400 font-inter text-sm mb-2">Showing results for</p>
                <h2 className="font-playfair text-3xl font-bold text-slate-900">"{searchQuery}"</h2>
              </div>
            ) : (
              <div className="flex items-center gap-4 mb-12">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
                <div className="flex flex-col items-center">
                  <Sparkles size={20} className="text-amber-500 mb-2" />
                  <h2 className="font-playfair text-4xl font-bold text-slate-900">
                    {activeCategoryData.name}
                  </h2>
                </div>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
              </div>
            )}

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item, index) => (
                  <MenuItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center max-w-md mx-auto">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mb-8 relative inline-block"
                >
                  <XCircle size={80} className="text-slate-200" />
                  <div className="absolute -top-2 -right-2 bg-amber-500 text-white p-2 rounded-full shadow-lg">
                    <Utensils size={20} />
                  </div>
                </motion.div>

                <h3 className="font-playfair text-3xl font-bold text-slate-900 mb-4">
                  {searchQuery ? "A Mysterious Dish..." : "A Quiet Moment in the Kitchen"}
                </h3>
                <p className="font-inter text-slate-500 mb-10 leading-relaxed">
                  {searchQuery
                    ? `We couldn't find "${searchQuery}" in our kitchen today. Our chefs are masters of many crafts, but this one is still a secret!`
                    : `Sorry, no ${dietaryFilter.toLowerCase()} dish is available in this category. We invite you to explore our other categories or try a different filter to find something you'll love!`}
                </p>

                <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 text-left relative overflow-hidden group">
                  <div className="relative z-10">
                    <span className="text-[10px] items-center bg-amber-200/50 text-amber-700 px-3 py-1 rounded-full font-black uppercase tracking-widest mb-4 inline-block">
                      Chef's Recommendation
                    </span>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Try our {restaurant.featured_recommendation?.title || "Special"}</h4>
                    <p className="text-slate-600 text-sm mb-6">{restaurant.featured_recommendation?.description || "A crowd favorite that never disappoints!"}</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setDietaryFilter(restaurant.featured_recommendation?.action?.dietary || 'All');
                        handleCategoryChange(restaurant.featured_recommendation?.action?.category || restaurant.categories[0].id);
                      }}
                      className="flex items-center gap-2 text-amber-600 font-bold text-sm hover:gap-4 transition-all group-hover:text-amber-700 cursor-pointer"
                    >
                      Take me there <ArrowRight size={16} />
                    </button>
                  </div>
                  <Sparkles className="absolute -bottom-4 -right-4 text-amber-200/30 w-32 h-32 rotate-12" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-slate-900 py-12 sm:py-20 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="w-12 sm:w-16 h-1 bg-amber-500 mb-6 sm:mb-8 rounded-full" />
            <h3 className="font-playfair text-2xl sm:text-4xl font-bold mb-3 sm:mb-4">{restaurant.name}</h3>
            <p className="font-inter text-slate-400 text-sm sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed">
              {restaurant.description}
            </p>

            <div className="flex gap-4 sm:gap-8 mb-8 sm:mb-12 border-y border-white/10 py-6 sm:py-8">
              <div className="text-center">
                <p className="text-amber-500 text-[10px] sm:text-xs font-bold tracking-wider mb-1">VISIT US</p>
                <p className="text-xs sm:text-sm">{restaurant.location}</p>
              </div>
              <div className="w-px bg-white/10" />
              <div className="text-center">
                <p className="text-amber-500 text-[10px] sm:text-xs font-bold tracking-wider mb-1">CALL US</p>
                <p className="text-xs sm:text-sm">{restaurant.phone}</p>
              </div>
            </div>

            <div className="text-[9px] sm:text-[10px] text-white/30 uppercase tracking-[0.4em] font-bold">
              Designed for Perfection &bull; {restaurant.name}
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Table Selection Modal */}
      <AnimatePresence>
        {showTableModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTableModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[40px] p-10 shadow-2xl border border-slate-100/50 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 gold-gradient" />

              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Utensils className="text-amber-600" size={32} />
                </div>
                <h3 className="font-playfair text-3xl font-bold text-slate-900 mb-3">Which table?</h3>
                <p className="font-inter text-slate-500 text-sm">Please let us know your table number so our staff can find you.</p>
              </div>

              <div className="flex gap-4 mb-10">
                {[12, 14, 15, 18].map(num => (
                  <button
                    key={num}
                    onClick={() => setTableNumber(num.toString())}
                    className={`flex-1 h-14 rounded-2xl font-black transition-all cursor-pointer ${tableNumber === num.toString()
                        ? 'bg-amber-600 text-white shadow-lg scale-105'
                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                      }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <button
                  disabled={!tableNumber}
                  onClick={() => {
                    setShowTableModal(false);
                    setWaiterStatus('calling');
                    setTimeout(() => setWaiterStatus('active'), 2500);
                  }}
                  className="w-full py-4 gold-gradient text-white rounded-2xl font-bold tracking-wide shadow-xl shadow-amber-600/20 disabled:opacity-50 disabled:grayscale transition-all cursor-pointer"
                >
                  Call Now
                </button>
                <button
                  onClick={() => setShowTableModal(false)}
                  className="w-full py-3 text-slate-400 text-sm font-semibold hover:text-slate-600 transition-colors cursor-pointer"
                >
                  Maybe later
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Waiter Request Status Toast */}
      <AnimatePresence>
        {waiterStatus !== 'idle' && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-48 left-4 right-4 md:left-auto md:right-8 md:w-80 z-[100]"
          >
            <div className="bg-slate-900 border border-white/10 rounded-3xl p-4 shadow-2xl backdrop-blur-xl flex items-center gap-4">
              <div className="relative">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${waiterStatus === 'calling' ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`}>
                  {waiterStatus === 'calling' ? <ChefHat className="text-white" size={24} /> : <Utensils className="text-white" size={24} />}
                </div>
                {waiterStatus === 'calling' && (
                  <div className="absolute inset-0 rounded-2xl border-2 border-amber-500 animate-ping opacity-50" />
                )}
              </div>

              <div className="flex-1">
                <p className="text-white text-sm font-bold">
                  {waiterStatus === 'calling' ? 'Calling Waiter...' : 'Waiter Assigned'}
                </p>
                <p className="text-white/50 text-[10px] uppercase tracking-wider">
                  {waiterStatus === 'calling' ? 'Sending request to staff' : `Table #${tableNumber} • Staff on the way`}
                </p>
              </div>

              <button
                onClick={() => setWaiterStatus('idle')}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <XCircle size={16} className="text-white/40" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Switch Restaurant Button */}
      {menuData.restaurants.length > 1 && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { delay: 0.1, type: "spring", stiffness: 200, damping: 15 } }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed bottom-28 right-8 w-16 h-16 bg-white hover:bg-slate-50 text-slate-800 rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.1)] flex items-center justify-center z-50 border-2 border-slate-100 cursor-pointer group"
          onClick={() => {
            const other = menuData.restaurants.find(r => r.id !== restaurant?.id) || menuData.restaurants[0];
            navigate(`/${other.id}`);
          }}
        >
          <Store size={24} className="text-amber-600 transition-transform group-hover:rotate-12" />
          <span className="absolute right-[76px] bg-slate-900 text-white text-xs py-2 px-3 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl font-bold font-inter flex items-center">
            Go to {menuData.restaurants.find(r => r.id !== restaurant?.id)?.name || 'Other'}
            {/* Tooltip arrow pointing right to the button */}
            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45" />
          </span>
        </motion.button>
      )}

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, transition: { type: "spring", stiffness: 200, damping: 15 } }}
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="fixed bottom-8 right-8 w-16 h-16 gold-gradient text-white rounded-full shadow-[0_15px_40px_rgba(217,119,6,0.4)] flex items-center justify-center z-50 border-2 border-white/30 cursor-pointer"
        onClick={() => {
          if (waiterStatus === 'idle') {
            setShowTableModal(true);
          } else {
            setWaiterStatus('idle'); // Toggle off if already active
          }
        }}
      >
        <Utensils size={28} />
        {waiterStatus === 'idle' && (
          <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-bounce" />
        )}
      </motion.button>
    </div>
  );
};

export default MenuPage;
