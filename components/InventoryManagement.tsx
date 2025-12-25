
import React, { useState, useEffect } from 'react';
import { store } from '../services/mockStore';
import { Product, InventoryLog, User, InventoryLogReason } from '../types';

const InventoryManagement: React.FC<{ user: User }> = ({ user }) => {
  const [logs, setLogs] = useState<InventoryLog[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [showInModal, setShowInModal] = useState(false);
  const [showOutModal, setShowOutModal] = useState(false);

  useEffect(() => {
    setLogs(store.getLogs());
    setProducts(store.getProducts());
  }, []);

  const refreshData = () => {
    setLogs(store.getLogs());
    setProducts(store.getProducts());
  };

  const handleStockAction = (e: React.FormEvent<HTMLFormElement>, type: 'IN' | 'OUT') => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const productId = formData.get('productId') as string;
    const quantity = Number(formData.get('quantity'));
    const reason = formData.get('reason') as InventoryLogReason;
    const supplier = formData.get('supplier') as string;

    try {
      store.updateStock(productId, quantity, type, reason, user.id, supplier);
      refreshData();
      setShowInModal(false);
      setShowOutModal(false);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const getProductName = (id: string) => products.find(p => p.id === id)?.name || 'Unknown';

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={() => setShowInModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Stock In (Restock)
        </button>
        <button
          onClick={() => setShowOutModal(true)}
          className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
          Stock Out (Manual)
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-bold text-slate-800">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Product</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase text-center">Qty</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Reason / Supplier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">No transactions recorded yet.</td>
                </tr>
              ) : (
                logs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors text-sm">
                    <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                      {new Date(log.date).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800">{getProductName(log.productId)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                        log.type === 'IN' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {log.type}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-center font-bold ${log.type === 'IN' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {log.type === 'IN' ? '+' : '-'}{log.quantity}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-slate-700">{log.reason}</div>
                      {log.supplier && <div className="text-[10px] text-slate-400 font-medium">From: {log.supplier}</div>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal logic for In/Out forms omitted for brevity but follows ProductCatalog pattern */}
      {(showInModal || showOutModal) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-scaleIn">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-lg font-bold">{showInModal ? 'Stock In' : 'Stock Out'}</h3>
              <button onClick={() => { setShowInModal(false); setShowOutModal(false); }} className="text-slate-400">&times;</button>
            </div>
            <form onSubmit={(e) => handleStockAction(e, showInModal ? 'IN' : 'OUT')} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Select Product</label>
                <select name="productId" required className="w-full px-4 py-2 border rounded-lg">
                  {products.map(p => <option key={p.id} value={p.id}>{p.name} (Available: {p.stock})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <input type="number" min="1" name="quantity" required className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Reason</label>
                <select name="reason" className="w-full px-4 py-2 border rounded-lg">
                  {showInModal ? (
                    <option value={InventoryLogReason.STOCK_IN}>Normal Restock</option>
                  ) : (
                    <>
                      <option value={InventoryLogReason.DAMAGE}>Damage</option>
                      <option value={InventoryLogReason.ADJUSTMENT}>Inventory Adjustment</option>
                    </>
                  )}
                </select>
              </div>
              {showInModal && (
                <div>
                  <label className="block text-sm font-medium mb-1">Supplier Name</label>
                  <input name="supplier" placeholder="e.g. Global Tech" className="w-full px-4 py-2 border rounded-lg" />
                </div>
              )}
              <div className="pt-4 flex gap-3">
                <button type="submit" className={`flex-1 py-2 text-white rounded-lg font-bold ${showInModal ? 'bg-emerald-600' : 'bg-rose-600'}`}>
                  Confirm {showInModal ? 'Stock In' : 'Stock Out'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;
