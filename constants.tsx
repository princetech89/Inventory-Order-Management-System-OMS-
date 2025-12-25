
import React from 'react';
import { UserRole, Product, User, Order, OrderStatus } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'MacBook Pro 14', sku: 'LAP-MBP-14', category: 'Electronics', price: 1999, stock: 45, reorderLevel: 10, active: true },
  { id: '2', name: 'iPhone 15 Pro', sku: 'PHN-I15-P', category: 'Electronics', price: 999, stock: 120, reorderLevel: 25, active: true },
  { id: '3', name: 'Ergonomic Desk Chair', sku: 'FUR-CHR-01', category: 'Furniture', price: 299, stock: 8, reorderLevel: 15, active: true },
  { id: '4', name: 'Mechanical Keyboard', sku: 'ACC-KB-MECH', category: 'Accessories', price: 129, stock: 65, reorderLevel: 20, active: true },
  { id: '5', name: 'UltraWide Monitor', sku: 'ACC-MON-34', category: 'Accessories', price: 499, stock: 4, reorderLevel: 10, active: true },
];

export const INITIAL_USERS: User[] = [
  { id: 'u1', email: 'admin@omnistock.com', name: 'Admin User', role: UserRole.ADMIN, active: true },
  { id: 'u2', email: 'manager@omnistock.com', name: 'Stock Manager', role: UserRole.MANAGER, active: true },
  { id: 'u3', email: 'sales@omnistock.com', name: 'Sales rep', role: UserRole.SALES, active: true },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    customerId: 'CUST-01',
    customerName: 'TechCorp Solutions',
    items: [{ productId: '1', quantity: 2, priceAtOrder: 1999 }],
    totalAmount: 3998,
    status: OrderStatus.DELIVERED,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'ORD-1002',
    customerId: 'CUST-02',
    customerName: 'Alice Johnson',
    items: [{ productId: '2', quantity: 1, priceAtOrder: 999 }],
    totalAmount: 999,
    status: OrderStatus.CONFIRMED,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Icons as React components for easy usage
export const Icons = {
  Dashboard: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  Catalog: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>,
  Inventory: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
  Orders: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>,
  Alerts: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  Reports: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  Users: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
};
