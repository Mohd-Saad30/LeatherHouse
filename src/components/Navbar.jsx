import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Search, Package, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`);
    } else {
      navigate('/');
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md shadow-lg shadow-amber-900/10 border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-600 rounded flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">L</span>
              </div>
              <span className="text-white font-serif text-2xl tracking-wider hidden sm:block">LEATHERHOUSE</span>
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search premium accessories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-700/50 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all placeholder-zinc-500"
              />
              <button type="submit" className="absolute left-3 top-2.5 text-zinc-400 hover:text-amber-500 transition-colors">
                <Search size={18} />
              </button>
            </form>
          </div>

          {/* Icons & Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/orders" className="text-zinc-300 hover:text-amber-500 transition-colors flex items-center gap-2 text-sm uppercase tracking-wide font-medium">
              <Package size={20} />
              <span>My Orders</span>
            </Link>
            
            <Link to="/cart" className="relative text-zinc-300 hover:text-amber-500 transition-colors">
              <ShoppingBag size={24} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative text-zinc-300 hover:text-amber-500 transition-colors">
              <ShoppingBag size={24} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-zinc-300 hover:text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800 absolute w-full">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <Search size={18} className="absolute left-3 top-2.5 text-zinc-400" />
            </form>
            <Link 
              to="/orders" 
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 text-zinc-300 hover:text-white px-2 py-2 rounded-md hover:bg-zinc-800"
            >
              <Package size={20} />
              <span>My Orders</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
