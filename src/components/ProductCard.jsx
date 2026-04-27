import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden group hover:border-amber-500/50 transition-colors duration-300">
      <div className="relative aspect-square overflow-hidden bg-zinc-800">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
      </div>
      
      <div className="p-5">
        <div className="text-xs font-medium text-amber-500 mb-2 uppercase tracking-wider">
          {product.category}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl text-zinc-300">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="p-2.5 bg-zinc-800 text-white rounded-full hover:bg-amber-600 hover:text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-zinc-900"
            aria-label="Add to Cart"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
