import { create } from 'zustand';
import { Database } from '@/types/database';

type Table = Database['public']['Tables']['tables']['Row'];
type Order = Database['public']['Tables']['orders']['Row'];
type OrderItem = Database['public']['Tables']['order_items']['Row'];

interface PosState {
  tables: Table[];
  orders: Order[];
  orderItems: OrderItem[];
  setTables: (tables: Table[]) => void;
  setOrders: (orders: Order[]) => void;
  setOrderItems: (orderItems: OrderItem[]) => void;
  upsertTable: (table: Table) => void;
  upsertOrder: (order: Order) => void;
  upsertOrderItem: (orderItem: OrderItem) => void;
}

export const usePosStore = create<PosState>((set) => ({
  tables: [],
  orders: [],
  orderItems: [],
  setTables: (tables) => set({ tables }),
  setOrders: (orders) => set({ orders }),
  setOrderItems: (orderItems) => set({ orderItems }),
  upsertTable: (table) => set((state) => {
    const exists = state.tables.find(t => t.id === table.id);
    if (exists) {
      return { tables: state.tables.map(t => t.id === table.id ? table : t) };
    }
    return { tables: [...state.tables, table] };
  }),
  upsertOrder: (order) => set((state) => {
    const exists = state.orders.find(o => o.id === order.id);
    if (exists) {
      return { orders: state.orders.map(o => o.id === order.id ? order : o) };
    }
    return { orders: [...state.orders, order] };
  }),
  upsertOrderItem: (orderItem) => set((state) => {
    const exists = state.orderItems.find(oi => oi.id === orderItem.id);
    if (exists) {
      return { orderItems: state.orderItems.map(oi => oi.id === orderItem.id ? orderItem : oi) };
    }
    return { orderItems: [...state.orderItems, orderItem] };
  })
}));
