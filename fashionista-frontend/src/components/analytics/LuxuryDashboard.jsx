import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDashboard } from '../../services/api';
import { Sparkles, ShoppingBag, Heart, Clock, ArrowRight, Star, TrendingUp, Layers, Shirt, Footprints, Crown, Zap, Award } from 'lucide-react';

const LuxuryDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboard();
        setDashboardData(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const categories = [
    { name: 'Tops', count: 12, icon: Shirt },
    { name: 'Bottoms', count: 8, icon: Footprints },
    { name: 'Dresses', count: 6, icon: Layers },
    { name: 'Jackets', count: 5, icon: Crown },
    { name: 'Shoes', count: 10, icon: TrendingUp },
  ];

  const recommendations = [
    { id: 1, name: 'Casual Summer', items: ['White Shirt', 'Beige Pants', 'Sneakers'], occasion: 'Casual' },
    { id: 2, name: 'Formal Meeting', items: ['Blazer', 'Trousers', 'Leather Shoes'], occasion: 'Formal' },
    { id: 3, name: 'Party Night', items: ['Black Dress', 'Heels', 'Clutch'], occasion: 'Party' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen minimal-bg flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center mx-auto mb-4">
            <Sparkles size={32} className="text-[#722F37]" />
          </div>
          <div className="text-[#722F37] text-xl font-['Playfair_Display']">Loading your dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen minimal-bg pb-32">
      
      <div className="fixed w-[500px] h-[500px] rounded-full minimal-orb" style={{background: 'radial-gradient(circle, #722F37, transparent 70%)', top: '-150px', right: '-100px'}} />
      <div className="fixed w-[400px] h-[400px] rounded-full minimal-orb-2" style={{background: 'radial-gradient(circle, #A17C8B, transparent 70%)', bottom: '-100px', left: '-100px'}} />

      <div className="relative px-6 pt-12 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
                  <Sparkles size={24} className="text-[#722F37]" />
                </div>
                <h1 className="text-3xl md:text-4xl font-['Playfair_Display'] text-gradient">Welcome back, {user?.username}</h1>
              </div>
              <p className="text-[#A17C8B] text-sm tracking-widest ml-16 flex items-center gap-2">
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
                YOUR PERSONAL STYLE CURATOR
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
              </p>
            </div>
            <div className="glass-card px-4 py-2 rounded-full flex items-center gap-2">
              <Zap size={16} className="text-[#722F37]" />
              <span className="text-[#722F37] text-sm">Today's Style</span>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <p className="text-[#A17C8B] text-sm tracking-widest mb-2 flex items-center gap-2">
                  <Award size={14} className="text-[#8B1538]" />
                  OUTFIT OF THE DAY
                </p>
                <h2 className="text-2xl md:text-3xl font-['Playfair_Display'] text-[#722F37] mb-2">Effortless Elegance</h2>
                <p className="text-[#666] text-sm mb-4">White silk blouse • Beige tailored trousers • Nude heels</p>
                <button className="flex items-center gap-2 text-[#722F37] hover:text-[#8B1538] transition group">
                  <span>View Details</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                {[{icon: Shirt, label: 'Top'}, {icon: Footprints, label: 'Bottom'}, {icon: TrendingUp, label: 'Shoes'}].map((item, i) => (
                  <div key={i} className="w-16 h-16 rounded-full glass-card flex items-center justify-center">
                    <item.icon size={24} className="text-[#722F37]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 -mt-12">
          <div className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#A17C8B] text-sm">Total Items</p>
                <p className="text-3xl font-bold text-[#722F37] font-['Playfair_Display']">{dashboardData?.totalClothes || 0}</p>
              </div>
              <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
                <ShoppingBag size={18} className="text-[#722F37]" />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#A17C8B] text-sm">Favorite Color</p>
                <p className="text-3xl font-bold text-[#722F37] font-['Playfair_Display']">{dashboardData?.favoriteColor || 'N/A'}</p>
              </div>
              <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
                <Heart size={18} className="text-[#722F37]" />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#A17C8B] text-sm">Saved Outfits</p>
                <p className="text-3xl font-bold text-[#722F37] font-['Playfair_Display']">{dashboardData?.totalOutfits || 0}</p>
              </div>
              <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
                <Clock size={18} className="text-[#722F37]" />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#A17C8B] text-sm">Categories</p>
                <p className="text-3xl font-bold text-[#722F37] font-['Playfair_Display']">{categories.length}</p>
              </div>
              <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
                <Layers size={18} className="text-[#722F37]" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-['Playfair_Display'] text-[#722F37] flex items-center gap-2">
              <Layers size={24} className="text-[#8B1538]" />
              My Wardrobe Categories
            </h2>
            <button className="text-[#A17C8B] text-sm hover:text-[#722F37] transition">View All</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div key={i} className="glass-card rounded-2xl p-6 text-center transition-all duration-500 hover:-translate-y-2 cursor-pointer group">
                  <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition">
                    <Icon size={20} className="text-[#722F37]" />
                  </div>
                  <p className="font-medium text-[#1A1A1A]">{cat.name}</p>
                  <p className="text-xs text-[#A17C8B]">{cat.count} items</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-['Playfair_Display'] text-[#722F37] flex items-center gap-2">
              <Sparkles size={24} className="text-[#8B1538]" />
              Recommended Outfits
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((rec) => (
              <div key={rec.id} className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-[#A17C8B] uppercase tracking-wider">{rec.occasion}</span>
                  <button className="text-[#722F37] hover:scale-110 transition"><Star size={16} /></button>
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2 font-['Playfair_Display']">{rec.name}</h3>
                <ul className="space-y-1 mb-4">
                  {rec.items.map((item, idx) => <li key={idx} className="text-sm text-[#666]">• {item}</li>)}
                </ul>
                <button className="w-full py-2 rounded-full glass-card text-[#722F37] hover:bg-[#722F37] hover:text-white transition text-sm font-medium">
                  Try This Look
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuxuryDashboard;