
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  SALES = 'SALES'
}

export enum OrderStatus {
  CREATED = 'CREATED',
  CONFIRMED = 'CONFIRMED',
  PACKED = 'PACKED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export enum InventoryLogReason {
  ORDER = 'ORDER',
  DAMAGE = 'DAMAGE',
  ADJUSTMENT = 'ADJUSTMENT',
  STOCK_IN = 'STOCK_IN'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  reorderLevel: number;
  active: boolean;
}

export interface InventoryLog {
  id: string;
  productId: string;
  quantity: number;
  type: 'IN' | 'OUT';
  reason: InventoryLogReason;
  supplier?: string;
  date: string;
  userId: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  priceAtOrder: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export type ViewType = 'DASHBOARD' | 'CATALOG' | 'INVENTORY' | 'ORDERS' | 'ALERTS' | 'REPORTS' | 'USERS' | 'ORDER_DETAILS';
