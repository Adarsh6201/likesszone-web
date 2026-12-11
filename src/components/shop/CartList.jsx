import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { getImageUrl } from '../../services/api';

const CartList = ({ cart = [], onUpdateQuantity, onRemove, onClear }) => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl overflow-hidden p-6 space-y-6">
      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
        <span className="font-bold text-slate-700 dark:text-slate-300">Items ({cart.length})</span>
        <button
          onClick={onClear}
          className="text-xs text-red-500 hover:text-red-700 font-semibold"
        >
          Clear All
        </button>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800/60 space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex py-4 first:pt-0 last:pb-0">
            <img
              src={getImageUrl(item.image)}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80';
              }}
              className="h-24 w-24 rounded-2xl object-contain p-1 border border-slate-200 dark:border-slate-800"
            />
            <div className="ml-6 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{item.name}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {item.variant && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        Length: {item.variant}
                      </span>
                    )}
                    <p className="text-xs text-slate-400 capitalize">{(item.category || item.categorySlug || 'Category').replace(/-/g, ' ')}</p>
                  </div>
                </div>
                <span className="text-base font-extrabold text-slate-900 dark:text-indigo-400">
                  ₹{(Number(item.price || 0) * (item.quantity || 1)).toFixed(2)}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-xs mt-4">
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-55 dark:bg-slate-800">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="p-2 text-slate-500 hover:text-indigo-600"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-3.5 font-bold text-sm">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="p-2 text-slate-505 hover:text-indigo-600"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="flex items-center gap-1 text-red-500 hover:text-red-700 font-semibold"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartList;
