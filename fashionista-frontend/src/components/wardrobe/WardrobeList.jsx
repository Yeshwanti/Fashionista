import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getClothes, deleteClothing } from '../../services/api';
import { 
  Sparkles, 
  Shirt, 
  Footprints, 
  Layers, 
  Crown, 
  TrendingUp,
  Heart,
  PenSquare,
  Trash2,
  Plus,
  Filter,
  X,
  Star
} from 'lucide-react';

const WardrobeList = () => {
  const { user } = useAuth();
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredClothes, setFilteredClothes] = useState([]);

  // Categories with icons
  const categories = [
    { name: 'All', icon: Sparkles },
    { name: 'Shirt', icon: Shirt },
    { name: 'Pants', icon: Footprints },
    { name: 'Dress', icon: Layers },
    { name: 'Jacket', icon: Crown },
    { name: 'Shoes', icon: TrendingUp },
  ];

  useEffect(() => {
    fetchClothes();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredClothes(clothes);
    } else {
      setFilteredClothes(clothes.filter(item => 
        item.category.toLowerCase() === selectedCategory.toLowerCase()
      ));
    }
  }, [selectedCategory, clothes]);

  const fetchClothes = async () => {
    try {
      const response = await getClothes();
      setClothes(response.data);
      setFilteredClothes(response.data);
    } catch (error) {
      console.error('Failed to fetch clothes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteClothing(id);
        setClothes(clothes.filter(item => item.id !== id));
      } catch (error) {
        console.error('Failed to delete clothing:', error);
      }
    }
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    const found = categories.find(c => c.name.toLowerCase() === category.toLowerCase());
    return found ? found.icon : Sparkles;
  };

  if (loading) {
    return (
      <div className="min-h-screen minimal-bg flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center mx-auto mb-4">
            <Sparkles size={32} className="text-[#722F37]" />
          </div>
          <div className="text-[#722F37] text-xl font-['Playfair_Display']">Loading your wardrobe...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen minimal-bg pb-32">
      
      {/* Minimal Backdrop */}
      <div className="fixed w-[500px] h-[500px] rounded-full minimal-orb" style={{background: 'radial-gradient(circle, #722F37, transparent 70%)', top: '-150px', right: '-100px'}} />
      <div className="fixed w-[400px] h-[400px] rounded-full minimal-orb-2" style={{background: 'radial-gradient(circle, #A17C8B, transparent 70%)', bottom: '-100px', left: '-100px'}} />

      <div className="relative px-6 pt-12">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
                  <Shirt size={24} className="text-[#722F37]" />
                </div>
                <h1 className="text-3xl md:text-4xl font-['Playfair_Display'] text-gradient">My Wardrobe</h1>
              </div>
              <p className="text-[#A17C8B] text-sm tracking-widest ml-16 flex items-center gap-2">
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
                {clothes.length} items in your collection
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
              </p>
            </div>
            
            <button className="glass-card px-5 py-3 rounded-full flex items-center gap-2 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <Plus size={18} className="text-[#722F37]" />
              <span className="text-[#722F37] font-medium">Add New</span>
            </button>
          </div>

          {/* Category Filter */}
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-3 pb-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`
                      px-5 py-2.5 rounded-full flex items-center gap-2 transition-all duration-500 whitespace-nowrap
                      ${isActive 
                        ? 'glass-card shadow-lg text-[#722F37]' 
                        : 'hover:bg-white/30 text-[#A17C8B]'}
                    `}
                  >
                    <Icon size={16} className={isActive ? 'text-[#722F37]' : ''} />
                    <span className="text-sm font-medium">{cat.name}</span>
                    {isActive && (
                      <X size={14} className="ml-1 cursor-pointer" onClick={(e) => { e.stopPropagation(); setSelectedCategory('All'); }} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clothing Grid */}
          {filteredClothes.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">👗</div>
              <p className="text-[#A17C8B] text-lg font-['Playfair_Display']">No items found</p>
              <p className="text-[#A17C8B] text-sm">Add some clothes to your wardrobe!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredClothes.map((item) => {
                const CategoryIcon = getCategoryIcon(item.category);
                return (
                  <div key={item.id} className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl group">
                    
                    {/* Image/Icon */}
                    <div className="w-full h-40 rounded-xl bg-gradient-to-br from-[#F5F0E8] to-[#E8E0D8] flex items-center justify-center mb-4 relative overflow-hidden">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <CategoryIcon size={48} className="text-[#722F37]/40" />
                      )}
                      <button className="absolute top-3 right-3 w-8 h-8 rounded-full glass-card flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <Heart size={14} className="text-[#722F37]" />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-[#1A1A1A] text-lg font-['Playfair_Display']">{item.name}</h3>
                        <p className="text-[#A17C8B] text-sm">{item.category}</p>
                      </div>
                      <span className="text-xs text-[#A17C8B] bg-white/30 px-2 py-1 rounded-full">{item.color}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.occasion && (
                        <span className="text-xs text-[#A17C8B] bg-white/30 px-2 py-1 rounded-full">{item.occasion}</span>
                      )}
                      {item.season && (
                        <span className="text-xs text-[#A17C8B] bg-white/30 px-2 py-1 rounded-full">{item.season}</span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 rounded-full glass-card text-[#722F37] hover:bg-[#722F37] hover:text-white transition text-sm font-medium flex items-center justify-center gap-2">
                        <PenSquare size={14} />
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="py-2 px-4 rounded-full glass-card text-red-500 hover:bg-red-500 hover:text-white transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WardrobeList;