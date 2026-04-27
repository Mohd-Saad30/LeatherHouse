import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router';
import { PackageOpen, ArrowLeft } from 'lucide-react';

const OrdersPage = () => {
  const { orders } = useCart();

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <PackageOpen size={64} className="text-zinc-700 mb-6" />
        <h2 className="text-3xl font-serif text-amber-50 mb-4">No Orders Yet</h2>
        <p className="text-zinc-400 mb-8 max-w-md text-center">You haven't placed any orders. Start browsing our premium collection to find something you love.</p>
        <Link 
          to="/"
          className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-md font-medium transition-colors flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-serif mb-10 text-amber-50">My Orders</h1>

        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order.id} className="bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800">
              {/* Order Header */}
              <div className="bg-zinc-800/50 px-6 py-4 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-x-8 gap-y-2">
                  <div>
                    <p className="text-xs text-zinc-400 uppercase font-semibold">Order Placed</p>
                    <p className="text-sm text-zinc-200">{new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 uppercase font-semibold">Total</p>
                    <p className="text-sm font-medium text-amber-500">${order.total.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 uppercase font-semibold">Order #</p>
                    <p className="text-sm text-zinc-200">{order.id}</p>
                  </div>
                </div>
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="px-6 py-4">
                <ul className="divide-y divide-zinc-800">
                  {order.items.map((item) => (
                    <li key={item.id} className="py-4 flex">
                      <div className="flex-shrink-0 w-20 h-20 bg-zinc-800 rounded-md overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="ml-6 flex-1 flex flex-col justify-center">
                        <h4 className="text-base font-medium text-white">{item.name}</h4>
                        <p className="mt-1 text-sm text-zinc-400">{item.category}</p>
                        <p className="mt-1 text-sm text-zinc-300">Qty: {item.quantity}</p>
                      </div>
                      <div className="ml-4 flex-shrink-0 flex items-center">
                        <p className="text-base font-medium text-white">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
