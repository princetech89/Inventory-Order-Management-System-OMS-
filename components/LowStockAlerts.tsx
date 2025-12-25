
import React, { useState, useEffect } from 'react';
import { store } from '../services/mockStore';
import { Product, User } from '../types';

const LowStockAlerts: React.FC<{ user: User }> = () => {
  const [alerts, setAlerts] = useState<Product[]>([]);

  useEffect(() => {
    const products = store.getProducts();
    setAlerts(products.filter(p => p.stock <= p.reorderLevel));
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-rose-50 border border-rose-100 rounded-xl p-6 flex items-center gap-4 text-rose-800 shadow-sm">
        <div className="p-3 bg-rose-100 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-bold">Critical Stock Alert</h2>
          <p className="text-sm opacity-90 font-medium">{alerts.length} products require immediate attention to prevent stockouts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {alerts.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 -mr-12 -mt-12 rounded-full opacity-50"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-tight">{p.name}</h3>
                  <span className="text-xs font-mono text-slate-400">{p.sku}</span>
                </div>
                <span className="px-2 py-1 bg-rose-100 text-rose-700 text-[10px] font-black rounded uppercase tracking-wider">Urgent</span>
              </div>
              
              <div className="flex items-end justify-between mt-6">
                <div>
                  <p className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-widest">Current / Threshold</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-rose-600">{p.stock}</span>
                    <span className="text-slate-300 font-bold">/</span>
                    <span className="text-xl font-bold text-slate-400">{p.reorderLevel}</span>
                  </div>
                </div>
                <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors">
                  Create Restock
                </button>
              </div>

              <div className="mt-6 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-rose-500 rounded-full" 
                  style={{ width: `${Math.min(100, (p.stock / p.reorderLevel) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}

        {alerts.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-slate-200 border-dashed">
            <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-500 flex items-center justify-center rounded-full mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-slate-800 font-bold text-xl">All clear!</h3>
            <p className="text-slate-500">Inventory levels are currently within safe operating thresholds.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LowStockAlerts;
