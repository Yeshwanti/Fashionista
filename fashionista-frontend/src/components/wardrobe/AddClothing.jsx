import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addClothing } from '../../services/api';
import {
  Sparkles,
  Shirt,
  Footprints,
  Layers,
  Crown,
  TrendingUp,
  ArrowLeft,
  Plus,
  X,
  Check,
  Star
} from 'lucide-react';

const AddClothing = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    color: '',
    occasion: '',
    season: '',
    imageUrl: '',
  });

  const categories = ['Shirt', 'Pants', 'Dress', 'Jacket', 'Shoes', 'Skirt', 'Accessories'];
  const colors = ['Black', 'White', 'Blue', 'Red', 'Green', 'Beige', 'Brown', 'Pink', 'Purple', 'Gray', 'Yellow', 'Orange'];
  const occasions = ['Casual', 'Formal', 'Party', 'Sport', 'Work', 'Vacation', 'Everyday'];
  const seasons = ['Summer', 'Winter', 'Spring', 'Fall', 'All Season'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSuccess(false);

    try {
      await addClothing(formData);
      setSuccess(true);
      setFormData({
        name: '',
        category: '',
        color: '',
        occasion: '',
        season: '',
        imageUrl: '',
      });
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add clothing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen minimal-bg pb-32">
      
      {/* Minimal Backdrop */}
      <div className="fixed w-[500px] h-[500px] rounded-full minimal-orb" style={{background: 'radial-gradient(circle, #722F37, transparent 70%)', top: '-150px', right: '-100px'}} />
      <div className="fixed w-[400px] h-[400px] rounded-full minimal-orb-2" style={{background: 'radial-gradient(circle, #A17C8B, transparent 70%)', bottom: '-100px', left: '-100px'}} />

      <div className="relative px-6 pt-12">
        <div className="max-w-3xl mx-auto">
          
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
                  <Plus size={24} className="text-[#722F37]" />
                </div>
                <h1 className="text-3xl font-['Playfair_Display'] text-gradient">Add New Clothing</h1>
              </div>
              <p className="text-[#A17C8B] text-sm mt-1 ml-16 flex items-center gap-2">
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
                Add a new piece to your luxury wardrobe
                <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="glass-card rounded-3xl p-8 md:p-10">
            
            {success && (
              <div className="bg-green-50/80 backdrop-blur-sm border border-green-200 text-green-600 p-4 rounded-xl mb-6 flex items-center gap-2">
                <Check size={18} />
                <span>Clothing added successfully! Redirecting...</span>
              </div>
            )}

            {error && (
              <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 text-red-600 p-4 rounded-xl mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-[#722F37] text-sm font-medium mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] placeholder-[#A17C8B]/50 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm"
                  placeholder="e.g., Blue Denim Jacket"
                />
              </div>

              {/* Category & Color */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#722F37] text-sm font-medium mb-2">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm appearance-none"
                  >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#722F37] text-sm font-medium mb-2">Color *</label>
                  <select
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm appearance-none"
                  >
                    <option value="">Select color</option>
                    {colors.map(color => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Occasion & Season */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#722F37] text-sm font-medium mb-2">Occasion</label>
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm appearance-none"
                  >
                    <option value="">Select occasion</option>
                    {occasions.map(occ => (
                      <option key={occ} value={occ}>{occ}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#722F37] text-sm font-medium mb-2">Season</label>
                  <select
                    name="season"
                    value={formData.season}
                    onChange={handleChange}
                    className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm appearance-none"
                  >
                    <option value="">Select season</option>
                    {seasons.map(season => (
                      <option key={season} value={season}>{season}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-[#722F37] text-sm font-medium mb-2">Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  className="w-full bg-white/30 border border-white/30 rounded-xl px-4 py-3 text-[#1A1A1A] placeholder-[#A17C8B]/50 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#722F37] to-[#8B1538] text-white py-4 rounded-xl font-semibold hover:shadow-[0_10px_40px_rgba(114,47,55,0.4)] transition-all duration-500 hover:scale-[1.02] flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">✦</span>
                    Adding...
                  </span>
                ) : (
                  <>
                    <Plus size={18} />
                    <span>Add Clothing</span>
                    <Sparkles size={18} className="group-hover:scale-110 transition" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddClothing;