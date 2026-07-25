import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Sparkles, Star, Crown, Eye, EyeOff } from 'lucide-react';

const LuxuryRegister = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const result = await register({
      username: formData.username,
      email: formData.email,
      password: formData.password,
    });

    if (result.success) {
      setSuccess('Registration successful! Please login.');
      setTimeout(() => navigate('/login'), 2000);
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const silhouettes = [
    { icon: Crown, top: 5, left: 8, size: 80, delay: 0 },
    { icon: Crown, top: 75, left: 88, size: 50, delay: 2 },
    { icon: Crown, top: 12, left: 92, size: 60, delay: 4 },
    { icon: Crown, top: 85, left: 5, size: 70, delay: 1 },
    { icon: Crown, top: 45, left: 95, size: 45, delay: 3 },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center mesh-flow">
      
      <div className="absolute inset-0 opacity-30 silk-wave-1" style={{background: 'linear-gradient(180deg, rgba(114,47,55,0.08) 0%, transparent 40%, rgba(139,21,56,0.06) 80%, transparent 100%)'}} />
      <div className="absolute inset-0 opacity-20 silk-wave-2" style={{background: 'linear-gradient(180deg, transparent 20%, rgba(161,124,139,0.08) 50%, transparent 80%)'}} />
      <div className="absolute inset-0 opacity-15 silk-wave-3" style={{background: 'linear-gradient(180deg, rgba(114,47,55,0.05) 0%, transparent 30%, rgba(139,21,56,0.07) 60%, transparent 100%)'}} />

      {silhouettes.map((s, i) => {
        const Icon = s.icon;
        return (
          <div key={i} className={`absolute text-[#722F37] ${i % 2 === 0 ? 'float-silhouette' : 'float-silhouette-slow'}`} style={{top: `${s.top}%`, left: `${s.left}%`, fontSize: `${s.size}px`, animationDelay: `${s.delay}s`, opacity: 0.06}}>
            <Icon size={s.size} strokeWidth={0.5} />
          </div>
        );
      })}

      {Array.from({ length: 25 }, (_, i) => (
        <div key={i} className="absolute rounded-full bg-[#722F37] sparkle-float" style={{left: `${Math.random() * 100}%`, top: `${10 + Math.random() * 80}%`, width: `${2 + Math.random() * 6}px`, height: `${2 + Math.random() * 6}px`, animationDelay: `${Math.random() * 5}s`, opacity: 0.25}} />
      ))}

      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="absolute text-[#8B1538] sparkle-twinkle" style={{top: `${5 + i * 18}%`, left: `${3 + i * 20}%`, animationDelay: `${i * 0.8}s`, opacity: 0.12}}>
          <Star size={16 + i * 4} strokeWidth={0.5} />
        </div>
      ))}

      <div className="relative z-10 w-full max-w-md px-4 animate-fade-in-up">
        <div className="glass-card-strong rounded-3xl p-8 md:p-10">
          
          <div className="text-center mb-8">
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 rounded-full glass-card-strong flex items-center justify-center">
                <Sparkles size={32} className="text-[#722F37]" strokeWidth={1.5} />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gradient font-['Playfair_Display'] tracking-wide">Fashionista</h1>
            <p className="text-[#A17C8B] text-sm mt-2 tracking-[0.2em] font-light flex items-center justify-center gap-2">
              <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
              CREATE YOUR ACCOUNT
              <Star size={12} className="text-[#8B1538]" fill="#8B1538" />
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-[#1A1A1A] mb-2 font-['Playfair_Display']">Join Fashionista</h2>
          <p className="text-[#A17C8B] text-sm mb-8">Start building your luxury wardrobe</p>

          {error && <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 text-red-600 p-3 rounded-xl mb-4 text-sm">{error}</div>}
          {success && <div className="bg-green-50/80 backdrop-blur-sm border border-green-200 text-green-600 p-3 rounded-xl mb-4 text-sm">{success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[#722F37] text-sm mb-2 font-medium">Username</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17C8B]" />
                <input type="text" name="username" value={formData.username} onChange={handleChange} required className="w-full bg-white/30 border border-white/30 rounded-xl pl-12 pr-4 py-3 text-[#1A1A1A] placeholder-[#A17C8B]/50 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm" placeholder="Choose a username" />
              </div>
            </div>

            <div>
              <label className="block text-[#722F37] text-sm mb-2 font-medium">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17C8B]" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full bg-white/30 border border-white/30 rounded-xl pl-12 pr-4 py-3 text-[#1A1A1A] placeholder-[#A17C8B]/50 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm" placeholder="Enter your email" />
              </div>
            </div>

            <div>
              <label className="block text-[#722F37] text-sm mb-2 font-medium">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17C8B]" />
                <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} required className="w-full bg-white/30 border border-white/30 rounded-xl pl-12 pr-12 py-3 text-[#1A1A1A] placeholder-[#A17C8B]/50 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm" placeholder="Create a password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A17C8B] hover:text-[#722F37] transition">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#722F37] text-sm mb-2 font-medium">Confirm Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17C8B]" />
                <input type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required className="w-full bg-white/30 border border-white/30 rounded-xl pl-12 pr-12 py-3 text-[#1A1A1A] placeholder-[#A17C8B]/50 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition backdrop-blur-sm" placeholder="Confirm your password" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A17C8B] hover:text-[#722F37] transition">
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-[#722F37] to-[#8B1538] text-white py-3.5 rounded-xl font-semibold hover:shadow-[0_10px_40px_rgba(114,47,55,0.4)] transition-all duration-500 hover:scale-[1.02] flex items-center justify-center gap-2 group">
              {loading ? <span className="flex items-center gap-2"><span className="animate-spin">✦</span> Registering...</span> : <><span>Create Account</span><ArrowRight size={18} className="group-hover:translate-x-1 transition" /></>}
            </button>
          </form>

          <p className="text-center text-[#A17C8B] text-sm mt-6">Already have an account? <Link to="/login" className="text-[#722F37] hover:text-[#8B1538] transition font-medium">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LuxuryRegister;