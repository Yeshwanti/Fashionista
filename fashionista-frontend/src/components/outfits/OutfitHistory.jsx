import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOutfits, deleteOutfit } from '../../services/api';
import {
  Sparkles,
  Shirt,
  Footprints,
  Layers,
  Crown,
  TrendingUp,
  ArrowLeft,
  Trash2,
  Clock,
  Star,
  Calendar,
  Heart,
  ChevronRight
} from 'lucide-react';

const OutfitHistory = () => {
  const navigate = useNavigate();
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOutfits();
  }, []);

  const fetchOutfits = async () => {
    try {
      const response = await getOutfits();
      setOutfits(response.data);
    } catch (err) {
      setError('Failed to load outfit history');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this outfit?')) {
      try {
        await deleteOutfit(id);
        setOutfits(outfits.filter(outfit => outfit.id !== id));
      } catch (err) {
        setError('Failed to delete outfit');
        console.error(err);
      }
    }
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    const icons = {
      'Shirt': Shirt,
      'Pants': Footprints,
      'Dress': Layers,
      'Jacket': Crown,
      'Shoes': TrendingUp,
    };
    return icons[category] || Shirt;
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen minimal-bg flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center mx-auto mb-4">
            <Sparkles size={32} className="text-[#722F37]" />
          </div>
          <div className="text-[#722F37] text-xl font-['Playfair_Display']">Loading your outfit history...</div>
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
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <button 
              onClick={() => navigate('/')}
              className="p-3 rounded-full glass-card hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <ArrowLeft size={20} className="text-[#722F37]" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center">
                  <Heart size={24} className="text-[#722F37]" />
                </div>
                <h1 className="text-3xl font-['Playfair_Display'] text-gradient">Outfit History</h1>
              </div>
              <p className="text-[#A17C8B] text-sm mt-1 ml-16 flex items-center gap-2">
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
                {outfits.length} saved outfits
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
              </p>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 text-red-600 p-4 rounded-xl mb-6">
              {error}
            </div>
          )}

          {/* Outfits Grid */}
          {outfits.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center mx-auto mb-4">
                <Heart size={40} className="text-[#A17C8B]" />
              </div>
              <p className="text-[#A17C8B] text-xl font-['Playfair_Display']">No saved outfits yet</p>
              <p className="text-[#A17C8B] text-sm">Go to Recommendations and save your first outfit!</p>
              <button
                onClick={() => navigate('/recommendations')}
                className="mt-4 px-6 py-2 rounded-full glass-card text-[#722F37] hover:bg-[#722F37] hover:text-white transition"
              >
                Get Recommendations
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {outfits.map((outfit) => (
                <div key={outfit.id} className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                  
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center">
                        <Calendar size={18} className="text-[#722F37]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#1A1A1A] font-['Playfair_Display']">
                          {outfit.outfitName || 'Saved Outfit'}
                        </h3>
                        <p className="text-xs text-[#A17C8B] flex items-center gap-2">
                          <Clock size={12} />
                          {formatDate(outfit.savedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#A17C8B] bg-white/30 px-3 py-1 rounded-full">
                        {outfit.occasion || 'Any'}
                      </span>
                      <span className="text-xs text-[#A17C8B] bg-white/30 px-3 py-1 rounded-full">
                        {outfit.season || 'Any'}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  {outfit.description && (
                    <p className="text-sm text-[#A17C8B] mb-4 italic">"{outfit.description}"</p>
                  )}

                  {/* Items */}
                  <div className="space-y-2 mb-4">
                    {outfit.items && outfit.items.map((item, idx) => {
                      const Icon = getCategoryIcon(item.category);
                      return (
                        <div key={idx} className="flex items-center gap-3 bg-white/20 rounded-xl px-4 py-2">
                          <div className="w-8 h-8 rounded-full glass-card flex items-center justify-center">
                            <Icon size={14} className="text-[#722F37]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[#1A1A1A]">{item.name}</p>
                            <p className="text-xs text-[#A17C8B]">{item.category} • {item.color}</p>
                          </div>
                          <span className="text-xs text-[#A17C8B] bg-white/30 px-2 py-1 rounded-full">{item.season}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end">
                    <button
                      onClick={() => handleDelete(outfit.id)}
                      className="px-4 py-2 rounded-xl glass-card text-red-500 hover:bg-red-500 hover:text-white transition flex items-center gap-2"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OutfitHistory;