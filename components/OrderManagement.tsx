
import React, { useState, useEffect } from 'react';
import { store } from '../services/mockStore';
import { Order, OrderStatus, Product, User, UserRole, OrderItem } from '../types';

const OrderManagement: React.FC<{ user: User }> = ({ user }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    setOrders(store.getOrders());
    setProducts(store.getProducts());
  }, []);

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return alert('Add items to order');
    
    try {
      store.createOrder({
        customerName,
        customerId: `CUST-${Math.floor(Math.random()*1000)}`,
        items: cart,
        totalAmount: cart.reduce((acc, item) => acc + (item.priceAtOrder * item.quantity), 0)
      }, user.id);
      
      setOrders(store.getOrders());
      setShowCreateModal(false);
      setCart([]);
      setCustomerName('');
    } catch (err: any) {
      alert(err.message);
    }
  };

  const updateStatus = (id: string, status: OrderStatus) => {
    store.updateOrderStatus(id, status, user.id);
    setOrders(store.getOrders());
  };

  const getStatusColor = (status: OrderStatus) => {
    switch(status) {
      case OrderStatus.CREATED: return 'bg-blue-100 text-blue-700';
      case OrderStatus.CONFIRMED: return 'bg-indigo-100 text-indigo-700';
      case OrderStatus.SHIPPED: return 'bg-amber-100 text-amber-700';
      case OrderStatus.DELIVERED: return 'bg-emerald-100 text-emerald-700';
      case OrderStatus.CANCELLED: return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-800">Sales Orders</h3>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Sales Order
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Order ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Customer</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Total</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-blue-600">{order.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{order.customerName}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">${order.totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {order.status === OrderStatus.CREATED && (
                      <button onClick={() => updateStatus(order.id, OrderStatus.CONFIRMED)} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">Confirm</button>
                    )}
                    {order.status === OrderStatus.CONFIRMED && (
                      <button onClick={() => updateStatus(order.id, OrderStatus.SHIPPED)} className="text-amber-600 hover:text-amber-800 text-sm font-medium">Ship</button>
                    )}
                    {order.status === OrderStatus.SHIPPED && (
                      <button onClick={() => updateStatus(order.id, OrderStatus.DELIVERED)} className="text-emerald-600 hover:text-emerald-800 text-sm font-medium">Deliver</button>
                    )}
                    {order.status !== OrderStatus.DELIVERED && order.status !== OrderStatus.CANCELLED && (
                      <button onClick={() => updateStatus(order.id, OrderStatus.CANCELLED)} className="text-rose-600 hover:text-rose-800 text-sm font-medium">Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scaleIn">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-200 flex justify-between items-center z-10">
              <h3 className="text-lg font-bold">Create New Order</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400">&times;</button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">Customer Name</label>
                <input 
                  value={customerName} 
                  onChange={e => setCustomerName(e.target.value)} 
                  placeholder="Enter customer name..." 
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" 
                />
              </div>

              <div>
                <h4 className="font-bold text-slate-700 mb-3">Add Items</h4>
                <div className="grid grid-cols-1 gap-3">
                  {products.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-slate-500">${p.price} | Stock: {p.stock}</div>
                      </div>
                      <button 
                        onClick={() => {
                          const existing = cart.find(i => i.productId === p.id);
                          if (existing) {
                            setCart(cart.map(i => i.productId === p.id ? {...i, quantity: i.quantity + 1} : i));
                          } else {
                            setCart([...cart, { productId: p.id, quantity: 1, priceAtOrder: p.price }]);
                          }
                        }}
                        disabled={p.stock <= 0}
                        className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg text-sm font-bold disabled:opacity-50"
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {cart.length > 0 && (
                <div className="border-t pt-6">
                  <h4 className="font-bold text-slate-700 mb-3">Cart Summary</h4>
                  <div className="space-y-2">
                    {cart.map(item => {
                      const p = products.find(x => x.id === item.productId);
                      return (
                        <div key={item.productId} className="flex justify-between items-center text-sm">
                          <span>{p?.name} x {item.quantity}</span>
                          <span className="font-bold">${(item.priceAtOrder * item.quantity).toLocaleString()}</span>
                        </div>
                      );
                    })}
                    <div className="flex justify-between items-center border-t pt-2 mt-2 font-bold text-lg">
                      <span>Total Amount</span>
                      <span>${cart.reduce((acc, i) => acc + (i.priceAtOrder * i.quantity), 0).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              <button 
                onClick={handleCreateOrder}
                className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
