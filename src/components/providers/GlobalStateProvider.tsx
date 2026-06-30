"use client";

import { useEffect, useState } from "react";
import { useSupabaseRealtime } from "@/hooks/useSupabaseRealtime";
import { supabase } from "@/lib/supabase";
import { usePosStore } from "@/lib/store/posStore";
import { useStockStore } from "@/lib/store/stockStore";
import { useAuthStore } from "@/lib/store/authStore";
import { useRouter } from "next/navigation";

export function GlobalStateProvider({ children }: { children: React.ReactNode }) {
  const [isInitializing, setIsInitializing] = useState(true);
  const setTables = usePosStore((state) => state.setTables);
  const setOrders = usePosStore((state) => state.setOrders);
  const setOrderItems = usePosStore((state) => state.setOrderItems);
  
  const setIngredients = useStockStore((state) => state.setIngredients);
  const setStockTransactions = useStockStore((state) => state.setStockTransactions);
  const setMenuItems = useStockStore((state) => state.setMenuItems);

  const role = useAuthStore((state) => state.role);
  const router = useRouter();

  // Initialize real-time websocket listeners
  useSupabaseRealtime();

  useEffect(() => {
    // Basic route protection: redirect to login if no role is selected
    if (!role) {
      router.push("/login");
      return;
    }

    async function fetchInitialData() {
      try {
        const [
          { data: tables },
          { data: orders },
          { data: orderItems },
          { data: menuItems },
          { data: ingredients },
          { data: stockTransactions },
          { data: purchaseRequests },
          { data: recipes }
        ] = await Promise.all([
          ((supabase.from("tables") as any) as any).select("*"),
          ((supabase.from("orders") as any) as any).select("*"),
          ((supabase.from("order_items") as any) as any).select("*"),
          ((supabase.from("menu_items") as any) as any).select("*"),
          ((supabase.from("ingredients") as any) as any).select("*"),
          ((supabase.from("stock_transactions") as any) as any).select("*"),
          ((supabase.from("purchase_requests") as any) as any).select("*"),
          ((supabase.from("recipe_bom") as any) as any).select("*")
        ]);

        if (tables) setTables(tables as any);
        if (orders) setOrders(orders as any);
        if (orderItems) setOrderItems(orderItems as any);
        if (menuItems) setMenuItems(menuItems as any);
        if (ingredients) setIngredients(ingredients as any);
        if (stockTransactions) setStockTransactions(stockTransactions as any);
        if (purchaseRequests) useStockStore.getState().setPurchaseRequests(purchaseRequests as any);
        if (recipes) useStockStore.getState().setRecipes(recipes as any);

      } catch (error) {
        console.error("Error fetching initial data", error);
      } finally {
        setIsInitializing(false);
      }
    }

    fetchInitialData();
  }, [role, router, setTables, setOrders, setOrderItems, setMenuItems, setIngredients, setStockTransactions]);

  if (!role || isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return <>{children}</>;
}
