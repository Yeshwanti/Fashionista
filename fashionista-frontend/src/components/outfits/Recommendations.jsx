import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRecommendations, saveOutfit } from '../../services/api';
import {
  Sparkles,
  Shirt,
  Footprints,
  Layers,
  Crown,
  TrendingUp,
  ArrowLeft,
  Plus,
  Heart,
  Star,
  Zap,
  Clock,
  Check
} from 'lucide-react';

const Recommendations = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [error, setError] = useState('');
  
  const [filters, setFilters] = useState({
    occasion: '',
    season: '',
    preferredColor: '',
  });

  const occasions = ['Casual', 'Formal', 'Party', 'Sport', 'Work', 'Vacation', 'Everyday'];
  const seasons = ['Summer', 'Winter', 'Spring', 'Fall'];
  const colors = ['Black', 'White', 'Blue', 'Red', 'Green', 'Beige', 'Brown', 'Pink', 'Purple', 'Gray'];

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleGetRecommendations = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setRecommendations([]);

    try {
      const response = await getRecommendations(filters);
      setRecommendations(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get recommendations');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveOutfit = async (outfit, index) => {
    setSaving(true);
    try {
      const clothingIds = outfit.items.map(item => item.id);
      const outfitData = {
        outfitName: outfit.outfitName || `Outfit ${index + 1}`,
        occasion: outfit.occasion || filters.occasion,
        season: outfit.season || filters.season,
        description: outfit.description || 'Saved recommendation',
        clothingIds: clothingIds,
      };
      
      const response = await saveOutfit(outfitData);
      setSavedOutfits([...savedOutfits, response.data.id]);
      
      // Show success feedback
      const button = document.getElementById(`save-btn-${index}`);
      if (button) {
        button.textContent = 'Saved!';
        button.classList.add('bg-green-500', 'text-white');
        setTimeout(() => {
          button.textContent = 'Saved';
        }, 2000);
      }
    } catch (err) {
      setError('Failed to save outfit');
    } finally {
      setSaving(false);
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

  return (
    <div className="min-h-screen minimal-bg pb-32">
      
      {/* Minimal Backdrop */}
      <div className="fixed w-[500px] h-[500px] rounded-full minimal-orb" style={{background: 'radial-gradient(circle, #722F37, transparent 70%)', top: '-150px', right: '-100px'}} />
      <div className="fixed w-[400px] h-[400px] rounded-full minimal-orb-2" style={{background: 'radial-gradient(circle, #A17C8B, transparent 70%)', bottom: '-100px', left: '-100px'}} />

      <div className="relative px-6 pt-12">
        <div className="max-w-5xl mx-auto">
          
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
                  <Sparkles size={24} className="text-[#722F37]" />
                </div>
                <h1 className="text-3xl font-['Playfair_Display'] text-gradient">Outfit Recommendations</h1>
              </div>
              <p className="text-[#A17C8B] text-sm mt-1 ml-16 flex items-center gap-2">
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
                Get AI-powered outfit suggestions
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
              </p>
            </div>
          </div>

          {/* Filters Card */}
          <div className="glass-card rounded-3xl p-6 md:p-8 mb-8">
            <form onSubmit={handleGetRecommendations} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-[#722F37] text-sm font-medium mb-2">Occasion</label>
                <select
                  name="occasion"
                  value={filters.occasion}
                  onChange={handleFilterChange}
                  required
                  className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm appearance-none"
                >
                  <option value="">Select</option>
                  {occasions.map(occ => (
                    <option key={occ} value={occ}>{occ}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#722F37] text-sm font-medium mb-2">Season</label>
                <select
                  name="season"
                  value={filters.season}
                  onChange={handleFilterChange}
                  required
                  className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm appearance-none"
                >
                  <option value="">Select</option>
                  {seasons.map(season => (
                    <option key={season} value={season}>{season}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#722F37] text-sm font-medium mb-2">Preferred Color</label>
                <select
                  name="preferredColor"
                  value={filters.preferredColor}
                  onChange={handleFilterChange}
                  className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm appearance-none"
                >
                  <option value="">Any</option>
                  {colors.map(color => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#722F37] to-[#8B1538] text-white py-3 rounded-xl font-semibold hover:shadow-[0_10px_40px_rgba(114,47,55,0.4)] transition-all duration-500 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">✦</span>
                      Finding...
                    </span>
                  ) : (
                    <>
                      <Zap size={18} />
                      Get Recommendations
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 text-red-600 p-4 rounded-xl mb-6">
              {error}
            </div>
          )}

          {/* Recommendations Grid */}
          {loading ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center mx-auto mb-4 animate-spin">
                <Sparkles size={32} className="text-[#722F37]" />
              </div>
              <p className="text-[#A17C8B] text-lg font-['Playfair_Display']">Finding the perfect outfit...</p>
            </div>
          ) : recommendations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map((outfit, index) => {
                const isSaved = savedOutfits.includes(outfit.id);
                return (
                  <div key={index} className="glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-[#1A1A1A] font-['Playfair_Display']">
                          {outfit.outfitName || `Outfit ${index + 1}`}
                        </h3>
                        <p className="text-sm text-[#A17C8B]">{outfit.description || 'Recommended outfit'}</p>
                      </div>
                      <div className="text-xs text-[#A17C8B] bg-white/30 px-3 py-1 rounded-full">
                        {outfit.occasion || filters.occasion}
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-3 mb-4">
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
                    <button
                      id={`save-btn-${index}`}
                      onClick={() => handleSaveOutfit(outfit, index)}
                      disabled={isSaved || saving}
                      className={`w-full py-2.5 rounded-xl font-medium transition-all duration-500 flex items-center justify-center gap-2 ${
                        isSaved 
                          ? 'bg-green-500 text-white' 
                          : 'glass-card text-[#722F37] hover:bg-[#722F37] hover:text-white'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check size={16} />
                          Saved
                        </>
                      ) : (
                        <>
                          <Heart size={16} />
                          Save Outfit
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : null}

          {/* No Results */}
          {!loading && recommendations.length === 0 && !error && (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center mx-auto mb-4">
                <Sparkles size={40} className="text-[#A17C8B]" />
              </div>
              <p className="text-[#A17C8B] text-xl font-['Playfair_Display']">No recommendations yet</p>
              <p className="text-[#A17C8B] text-sm">Select your preferences and click "Get Recommendations"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Recommendations;