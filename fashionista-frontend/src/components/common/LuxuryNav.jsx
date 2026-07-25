import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Home, Plus, Sparkles, Clock, LayoutDashboard, LogOut, User, Crown } from 'lucide-react';
import { useState } from 'react';

const LuxuryNav = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [hovered, setHovered] = useState(null);

  const navItems = [
    { path: '/', icon: Home, label: 'Wardrobe' },
    { path: '/add', icon: Plus, label: 'Add' },
    { path: '/recommendations', icon: Sparkles, label: 'Recommend' },
    { path: '/outfits', icon: Clock, label: 'Outfits' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const goToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="glass-card px-6 py-3 rounded-full flex items-center gap-2 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)]">
        
        <button onClick={goToDashboard} className="pr-3 mr-2 border-r border-white/20 hover:opacity-80 transition">
          <Crown size={18} className="text-[#722F37]" />
        </button>

        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const isHovered = hovered === item.path;
          const Icon = item.icon;

          return (
            <Link key={item.path} to={item.path} onMouseEnter={() => setHovered(item.path)} onMouseLeave={() => setHovered(null)} className={`relative p-3 rounded-full transition-all duration-500 ${isActive ? 'bg-[#722F37]/20' : 'hover:bg-white/10'}`}>
              <Icon size={20} className={`transition-all duration-500 ${isActive ? 'text-[#722F37]' : 'text-[#A17C8B]'} ${isHovered ? 'scale-110 text-[#722F37]' : ''}`} />
              {isHovered && <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-white bg-[#1A1A1A]/80 px-2 py-1 rounded whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}

        <div className="pl-3 ml-2 border-l border-white/20 flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full glass-card flex items-center justify-center">
              <User size={14} className="text-[#722F37]" />
            </div>
            <span className="text-xs text-[#A17C8B] hidden sm:block">{user?.username}</span>
          </div>
          
          <button onClick={handleLogout} className="p-2 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-110">
            <LogOut size={16} className="text-[#A17C8B] hover:text-[#722F37] transition" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LuxuryNav;