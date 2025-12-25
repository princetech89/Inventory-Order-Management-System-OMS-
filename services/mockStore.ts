
import { Product, User, Order, InventoryLog, UserRole, OrderStatus, InventoryLogReason } from '../types';
import { INITIAL_PRODUCTS, INITIAL_USERS, INITIAL_ORDERS } from '../constants';

class MockStore {
  private products: Product[] = [];
  private users: User[] = [];
  private orders: Order[] = [];
  private logs: InventoryLog[] = [];

  constructor() {
    this.load();
  }

  private load() {
    const p = localStorage.getItem('oms_products');
    this.products = p ? JSON.parse(p) : INITIAL_PRODUCTS;
    const u = localStorage.getItem('oms_users');
    this.users = u ? JSON.parse(u) : INITIAL_USERS;
    const o = localStorage.getItem('oms_orders');
    this.orders = o ? JSON.parse(o) : INITIAL_ORDERS;
    const l = localStorage.getItem('oms_logs');
    this.logs = l ? JSON.parse(l) : [];
  }

  private save() {
    localStorage.setItem('oms_products', JSON.stringify(this.products));
    localStorage.setItem('oms_users', JSON.stringify(this.users));
    localStorage.setItem('oms_orders', JSON.stringify(this.orders));
    localStorage.setItem('oms_logs', JSON.stringify(this.logs));
  }

  // --- Product Services ---
  getProducts() { return this.products; }
  saveProduct(p: Product) {
    const idx = this.products.findIndex(x => x.id === p.id);
    if (idx >= 0) this.products[idx] = p;
    else this.products.push(p);
    this.save();
  }
  deleteProduct(id: string) {
    this.products = this.products.filter(p => p.id !== id);
    this.save();
  }

  // --- Inventory Services ---
  getLogs() { return this.logs; }
  updateStock(productId: string, quantity: number, type: 'IN' | 'OUT', reason: InventoryLogReason, userId: string, supplier?: string) {
    const product = this.products.find(p => p.id === productId);
    if (!product) throw new Error('Product not found');
    
    if (type === 'OUT' && product.stock < quantity) {
      throw new Error('Insufficient stock');
    }

    product.stock += (type === 'IN' ? quantity : -quantity);
    
    const log: InventoryLog = {
      id: Math.random().toString(36).substr(2, 9),
      productId,
      quantity,
      type,
      reason,
      supplier,
      date: new Date().toISOString(),
      userId
    };
    
    this.logs.unshift(log);
    this.save();
  }

  // --- Order Services ---
  getOrders() { return this.orders; }
  createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'status'>, userId: string) {
    // Validate stock for all items
    order.items.forEach(item => {
      const p = this.products.find(x => x.id === item.productId);
      if (!p || p.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${p?.name || 'unknown product'}`);
      }
    });

    // Deduct stock
    order.items.forEach(item => {
      this.updateStock(item.productId, item.quantity, 'OUT', InventoryLogReason.ORDER, userId);
    });

    const newOrder: Order = {
      ...order,
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      status: OrderStatus.CREATED,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.orders.unshift(newOrder);
    this.save();
    return newOrder;
  }

  updateOrderStatus(orderId: string, status: OrderStatus, userId: string) {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return;

    // Rollback stock if cancelled
    if (status === OrderStatus.CANCELLED && order.status !== OrderStatus.CANCELLED) {
      order.items.forEach(item => {
        this.updateStock(item.productId, item.quantity, 'IN', InventoryLogReason.ADJUSTMENT, userId, 'Order Rollback');
      });
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();
    this.save();
  }

  // --- User Services ---
  getUsers() { return this.users; }
  saveUser(u: User) {
    const idx = this.users.findIndex(x => x.id === u.id);
    if (idx >= 0) this.users[idx] = u;
    else this.users.push(u);
    this.save();
  }
}

export const store = new MockStore();
