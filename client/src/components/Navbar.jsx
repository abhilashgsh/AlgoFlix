import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { PlayCircle, User, LogOut, Search, Bell } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'} py-4 px-8`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <div className="flex items-center gap-8">
          <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2">
            <PlayCircle className="w-8 h-8 text-[#e50914] pulse-glow" />
            <span className="text-2xl font-black tracking-tighter text-white">
              ALGO<span className="text-[#e50914]">FLIX</span>
            </span>
          </Link>
          
          {user && (
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link to="/dashboard" className={`transition-colors ${location.pathname === '/dashboard' ? 'text-white' : 'text-gray-400 hover:text-white'}`}>Home</Link>
              <Link to="/dashboard?category=sorting" className="text-gray-400 hover:text-white transition-colors">Sorting</Link>
              <Link to="/dashboard?category=graphs" className="text-gray-400 hover:text-white transition-colors">Graphs</Link>
              <Link to="/dashboard?category=dp" className="text-gray-400 hover:text-white transition-colors">Dynamic Prog</Link>
              <Link to="/dashboard?category=my-list" className="text-gray-400 hover:text-white transition-colors">My List</Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <div className="hidden md:flex items-center gap-4">
                <Search className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Bell className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </div>
              
              <div className="relative group cursor-pointer flex items-center gap-3">
                <img src={user.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=algoflix"} alt="avatar" className="w-9 h-9 rounded-md border border-white/20 object-cover" />
                <div className="absolute right-0 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="glass rounded-xl p-2 w-48 border border-white/10 shadow-2xl">
                    <div className="p-3 border-b border-white/10 mb-2">
                      <p className="text-sm font-bold text-white truncate">{user.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                    </div>
                    <Link to="/profile" className="flex items-center gap-3 p-3 text-sm text-gray-300 hover:bg-white/5 rounded-lg transition-colors">
                      <User className="w-4 h-4" /> Profile
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 text-sm text-[#e50914] hover:bg-white/5 rounded-lg transition-colors">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <Link to="/login" className="bg-[#e50914] hover:bg-[#f40612] text-white px-6 py-2 rounded-md font-semibold transition-colors text-sm">
              Sign In
            </Link>
          )}
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;
