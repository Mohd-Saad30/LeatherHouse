import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, checkout } = useCart();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    checkout();
    navigate('/orders');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <ShoppingBag size={64} className="text-zinc-700 mb-6" />
        <h2 className="text-3xl font-serif text-amber-50 mb-4">Your Cart is Empty</h2>
        <p className="text-zinc-400 mb-8 max-w-md text-center">Looks like you haven't added any premium accessories to your cart yet.</p>
        <Link 
          to="/"
          className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-md font-medium transition-colors flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif mb-10 text-amber-50">Shopping Cart</h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          <div className="lg:col-span-7">
            <ul className="border-t border-zinc-800 divide-y divide-zinc-800">
              {cart.map((item) => (
                <li key={item.id} className="flex py-6 sm:py-10">
                  <div className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-md object-cover sm:w-32 sm:h-32 bg-zinc-900"
                    />
                  </div>

                  <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="text-lg font-medium text-white">
                            <Link to="/">{item.name}</Link>
                          </h3>
                        </div>
                        <p className="mt-1 text-sm text-amber-500 uppercase tracking-wide">{item.category}</p>
                        <p className="mt-1 text-sm font-medium text-zinc-300">${item.price.toFixed(2)}</p>
                      </div>

                      <div className="mt-4 sm:mt-0 sm:pr-9">
                        <div className="flex items-center border border-zinc-700 rounded-md max-w-fit">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 text-zinc-400 hover:text-white transition"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-4 py-2 text-white text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-2 text-zinc-400 hover:text-white transition"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        <div className="absolute top-0 right-0">
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="-m-2 p-2 inline-flex text-zinc-400 hover:text-red-500 transition-colors"
                          >
                            <span className="sr-only">Remove</span>
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order summary */}
          <section className="mt-16 bg-zinc-900 rounded-lg px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5">
            <h2 className="text-lg font-medium text-white mb-4">Order summary</h2>
            
            <dl className="space-y-4 text-sm text-zinc-300">
              <div className="flex items-center justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-white">${subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
                <dt className="flex items-center text-sm">
                  <span>Shipping estimate</span>
                </dt>
                <dd className="font-medium text-white">${shipping.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
                <dt className="text-base font-medium text-white">Order total</dt>
                <dd className="text-xl font-medium text-amber-500">${total.toFixed(2)}</dd>
              </div>
            </dl>

            <div className="mt-6">
              <button
                onClick={handleCheckout}
                className="w-full bg-amber-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 focus:ring-amber-500 transition-colors"
              >
                Checkout
              </button>
            </div>
            
            <div className="mt-6 text-center text-sm text-zinc-400">
              <p>
                or{' '}
                <Link to="/" className="text-amber-500 font-medium hover:text-amber-400 transition-colors">
                  Continue Shopping<span aria-hidden="true"> &rarr;</span>
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
