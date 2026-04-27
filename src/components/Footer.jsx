import React from 'react';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-amber-600 rounded flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">L</span>
              </div>
              <span className="text-white font-serif text-xl tracking-wider">LEATHERHOUSE</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Crafting premium leather accessories for those who appreciate the finer details. Quality that lasts a lifetime.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">Shop</h3>
            <ul className="space-y-4">
              <li><Link to="/?search=watches" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">Watches</Link></li>
              <li><Link to="/?search=belts" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">Belts</Link></li>
              <li><Link to="/?search=bags" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">Bags</Link></li>
              <li><Link to="/?search=new" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">Support</h3>
            <ul className="space-y-4">
              <li><Link to="/orders" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">Track Order</Link></li>
              <li><a href="#" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-amber-500 text-sm transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">Newsletter</h3>
            <p className="text-zinc-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-zinc-900 border border-zinc-800 text-white text-sm rounded-l-md px-4 py-2 w-full focus:outline-none focus:border-amber-500"
              />
              <button 
                type="submit" 
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-r-md text-sm font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Leatherhouse. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;