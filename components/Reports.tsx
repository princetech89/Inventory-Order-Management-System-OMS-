
import React from 'react';
import { store } from '../services/mockStore';
import { User } from '../types';

const Reports: React.FC<{ user: User }> = () => {
  const products = store.getProducts();
  const orders = store.getOrders();

  const totalInvValue = products.reduce((acc, p) => acc + (p.stock * p.price), 0);
  const totalRev = orders.reduce((acc, o) => acc + o.totalAmount, 0);

  const ReportRow = ({ label, value, subtext }: { label: string, value: string, subtext?: string }) => (
    <div className="flex items-center justify-between py-4 border-b border-slate-100">
      <div>
        <div className="font-bold text-slate-800">{label}</div>
        {subtext && <div className="text-xs text-slate-400">{subtext}</div>}
      </div>
      <div className="text-lg font-black text-slate-900">{value}</div>
    </div>
  );

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h3 className="text-2xl font-black text-slate-900 mb-8 border-b pb-4">Executive Summary</h3>
        <div className="space-y-2">
          <ReportRow label="Total Inventory Asset Value" value={`$${totalInvValue.toLocaleString()}`} subtext="Total cost basis of all stock on hand" />
          <ReportRow label="Lifetime Gross Revenue" value={`$${totalRev.toLocaleString()}`} subtext="Aggregated sales from all orders" />
          <ReportRow label="Active SKU Count" value={products.length.toString()} subtext="Number of distinct products tracked" />
          <ReportRow label="Average Order Value" value={`$${(orders.length ? totalRev / orders.length : 0).toLocaleString()}`} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg">
          <h4 className="text-slate-400 uppercase text-[10px] font-black tracking-[0.2em] mb-4">Stock Health</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-slate-500">Healthy Stock SKU</span>
              <span className="text-2xl font-black text-emerald-400">{products.filter(p => p.stock > p.reorderLevel).length}</span>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-slate-500">Low Stock SKUs</span>
              <span className="text-2xl font-black text-rose-400">{products.filter(p => p.stock <= p.reorderLevel).length}</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
               <div 
                 className="h-full bg-emerald-500" 
                 style={{ width: `${(products.filter(p => p.stock > p.reorderLevel).length / products.length) * 100}%` }}
               ></div>
            </div>
          </div>
        </div>

        <button className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-6 hover:bg-slate-50 transition-colors group">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
             <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <span className="font-bold text-slate-800">Export Full Audit Log</span>
          <span className="text-xs text-slate-400 mt-1">Generate CSV/PDF Report</span>
        </button>
      </div>
    </div>
  );
};

export default Reports;
