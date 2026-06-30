import { create } from 'zustand';
import { Database } from '@/types/database';

type Ingredient = Database['public']['Tables']['ingredients']['Row'];
type StockTransaction = Database['public']['Tables']['stock_transactions']['Row'];
type MenuItem = Database['public']['Tables']['menu_items']['Row'];
type PurchaseRequest = Database['public']['Tables']['purchase_requests']['Row'];
type RecipeBom = Database['public']['Tables']['recipe_bom']['Row'];

interface StockState {
  ingredients: Ingredient[];
  stockTransactions: StockTransaction[];
  menuItems: MenuItem[];
  purchaseRequests: PurchaseRequest[];
  recipes: RecipeBom[];
  setIngredients: (ingredients: Ingredient[]) => void;
  setStockTransactions: (transactions: StockTransaction[]) => void;
  setMenuItems: (menuItems: MenuItem[]) => void;
  setPurchaseRequests: (purchaseRequests: PurchaseRequest[]) => void;
  setRecipes: (recipes: RecipeBom[]) => void;
  upsertStockTransaction: (transaction: StockTransaction) => void;
  upsertIngredient: (ingredient: Ingredient) => void;
  upsertMenuItem: (menuItem: MenuItem) => void;
  upsertPurchaseRequest: (purchaseRequest: PurchaseRequest) => void;
}

export const useStockStore = create<StockState>((set) => ({
  ingredients: [],
  stockTransactions: [],
  menuItems: [],
  purchaseRequests: [],
  recipes: [],
  setIngredients: (ingredients) => set({ ingredients }),
  setStockTransactions: (stockTransactions) => set({ stockTransactions }),
  setMenuItems: (menuItems) => set({ menuItems }),
  setPurchaseRequests: (purchaseRequests) => set({ purchaseRequests }),
  setRecipes: (recipes) => set({ recipes }),
  upsertStockTransaction: (transaction) => set((state) => {
    const exists = state.stockTransactions.find(t => t.id === transaction.id);
    if (exists) {
      return { stockTransactions: state.stockTransactions.map(t => t.id === transaction.id ? transaction : t) };
    }
    return { stockTransactions: [...state.stockTransactions, transaction] };
  }),
  upsertIngredient: (ingredient) => set((state) => {
    const exists = state.ingredients.find(i => i.id === ingredient.id);
    if (exists) {
      return { ingredients: state.ingredients.map(i => i.id === ingredient.id ? ingredient : i) };
    }
    return { ingredients: [...state.ingredients, ingredient] };
  }),
  upsertMenuItem: (menuItem) => set((state) => {
    const exists = state.menuItems.find(m => m.id === menuItem.id);
    if (exists) {
      return { menuItems: state.menuItems.map(m => m.id === menuItem.id ? menuItem : m) };
    }
    return { menuItems: [...state.menuItems, menuItem] };
  }),
  upsertPurchaseRequest: (purchaseRequest) => set((state) => {
    const exists = state.purchaseRequests.find(p => p.id === purchaseRequest.id);
    if (exists) {
      return { purchaseRequests: state.purchaseRequests.map(p => p.id === purchaseRequest.id ? purchaseRequest : p) };
    }
    return { purchaseRequests: [...state.purchaseRequests, purchaseRequest] };
  })
}));
