import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Edit, Star, Tag, Sparkles, Eye, EyeOff } from 'lucide-react';
import { getImageUrl } from '../../services/api';

const ProductCatalogTable = ({ items = [], onDelete, onToggleFeatured, onToggleActive }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-500 font-semibold">
            <th className="py-3 px-4">Item Name</th>
            <th className="py-3 px-4">Category / Type</th>
            <th className="py-3 px-4 text-right">Price</th>
            <th className="py-3 px-4 text-center">Stock</th>
            <th className="py-3 px-4 text-center">Status</th>
            <th className="py-3 px-4 text-center">Featured Exclusives</th>
            <th className="py-3 px-4 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
          {items?.map((prod) => {
            const isEnabled = prod.isActive !== false;
            return (
            <tr key={prod.id} className={`hover:bg-slate-50 dark:hover:bg-slate-800/20 ${!isEnabled ? 'opacity-65' : ''}`}>
              <td className="py-3.5 px-4 flex items-center gap-3">
                <img
                  src={getImageUrl(prod.image) || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80'}
                  alt={prod.name || 'Product'}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80';
                  }}
                  className="h-10 w-10 rounded-lg object-contain p-1 border border-slate-200 dark:border-slate-800"
                />
                <div>
                  <p className="font-semibold text-slate-850 dark:text-white line-clamp-1">{prod.name || 'Unnamed Product'}</p>
                  <p className="text-[10px] text-slate-400">ID: {prod.id}</p>
                </div>
              </td>
              <td className="py-3.5 px-4 capitalize text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Tag className="h-3 w-3 text-indigo-500" />
                  {(prod.category || '').replace('-', ' ')}
                </span>
              </td>
              <td className="py-3.5 px-4 text-right font-semibold text-slate-800 dark:text-slate-100">
                ₹{(prod.price || 0).toFixed(2)}
              </td>
              <td className="py-3.5 px-4 text-center">
                <span className={`inline-block font-semibold px-2 py-0.5 rounded text-xs ${
                  (prod.stock || 0) < 10 
                    ? 'text-red-600 bg-red-50 dark:bg-red-950/20' 
                    : 'text-slate-700 dark:text-slate-350'
                }`}>
                  {prod.stock || 0} units
                </span>
              </td>
              <td className="py-3.5 px-4 text-center">
                <button
                  type="button"
                  onClick={() => onToggleActive && onToggleActive(prod)}
                  className={`px-3 py-1 rounded-full transition-all inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer border ${
                    isEnabled
                      ? 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-200 dark:hover:bg-emerald-900/60'
                      : 'text-red-600 bg-red-50 dark:bg-red-950/40 dark:text-red-400 border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/40'
                  }`}
                  title={isEnabled ? 'Enabled in Shop (Click to Disable)' : 'Disabled / Hidden from Shop (Click to Enable)'}
                >
                  {isEnabled ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span>{isEnabled ? 'Enabled' : 'Disabled'}</span>
                </button>
              </td>
              <td className="py-3.5 px-4 text-center">
                <button
                  type="button"
                  onClick={() => onToggleFeatured && onToggleFeatured(prod)}
                  className={`px-2.5 py-1 rounded-full transition-all inline-flex items-center gap-1 text-xs font-semibold ${
                    prod.featured
                      ? 'text-amber-700 bg-amber-100 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800 shadow-sm'
                      : 'text-slate-400 bg-slate-100 dark:bg-slate-800 hover:text-amber-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                  title={prod.featured ? 'Featured on Home Page (Click to remove)' : 'Mark as Featured on Home Page'}
                >
                  <Sparkles className={`h-3.5 w-3.5 ${prod.featured ? 'fill-amber-400 text-amber-500' : ''}`} />
                  <span>{prod.featured ? 'Featured' : 'Standard'}</span>
                </button>
              </td>
              <td className="py-3.5 px-4 text-center">
                <div className="flex items-center justify-center gap-2">
                  <Link 
                    to={`/admin/products/edit/${prod.id}`}
                    className="p-1.5 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => onDelete(prod.id)}
                    className="p-1.5 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ProductCatalogTable;
