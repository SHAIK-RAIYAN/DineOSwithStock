"use client";

import { useMemo } from "react";
import ChefView from "@/components/stockroom/ChefView";
import { useStockStore } from "@/lib/store/stockStore";
import { useAuthStore } from "@/lib/store/authStore";
import { calculateKitchenStock, getTransactionRows } from "@/lib/stockroom/stockUtils";
import { supabase } from "@/lib/supabase/client";

export default function ChefPage() {
  const { propertyId } = useAuthStore();
  const numPropertyId = propertyId || "1";
  const ingredients = useStockStore((state) => state.ingredients);
  const stockTransactions = useStockStore((state) => state.stockTransactions);
  const menuItems = useStockStore((state) => state.menuItems);
  const recipes = useStockStore((state) => state.recipes);

  const currentIngredients = useMemo(() => {
    return ingredients.filter((i) => i.property_id === numPropertyId);
  }, [ingredients, numPropertyId]);

  const stockRows = useMemo(() => {
    return currentIngredients.map((ingredient) => {
      // Kitchen stock is calculated from 'ISSUE' - 'CONSUME'
      const stock = calculateKitchenStock(ingredient.id, numPropertyId, stockTransactions as any);
      return {
        ingredient: {
          ...ingredient,
          property: "Default Property",
        },
        stock,
        parLevel: ingredient.par_level || 0,
        isLow: stock <= (ingredient.par_level || 0),
      };
    });
  }, [currentIngredients, stockTransactions, numPropertyId]);

  const recentConsumptionEntries = useMemo(() => {
    const consumeTransactions = stockTransactions.filter(
      (t) => t.transaction_type === "CONSUME" && t.property_id === numPropertyId
    );
    // map to TransactionLedgerEntry
    return consumeTransactions.map((t) => {
      const ingredient = ingredients.find((i) => i.id === t.ingredient_id);
      return {
        id: t.id,
        ingredientName: ingredient?.name || "Unknown",
        qty: t.quantity,
        unit: ingredient?.unit || "",
        property: "Default Property",
        type: "consume" as const,
        notes: t.notes || "",
      };
    }).slice(0, 10);
  }, [stockTransactions, numPropertyId, ingredients]);

  const availableRecipes = useMemo(() => {
    return menuItems.map((menuItem) => {
      const boms = recipes.filter((r) => r.menu_item_id === menuItem.id);
      return {
        name: menuItem.name,
        ingredients: boms.map((bom) => {
          const ingredient = ingredients.find((i) => i.id === bom.ingredient_id);
          return {
            id: bom.ingredient_id,
            name: ingredient?.name || "Unknown",
            qty: bom.quantity_required,
            unit: ingredient?.unit || "",
          };
        }),
      };
    }).filter((r) => r.ingredients.length > 0);
  }, [menuItems, recipes, ingredients]);

  const handleRaiseRequest = async (ingredientId: string) => {
    const qtyStr = window.prompt("Enter quantity to request from Store Room:");
    if (!qtyStr || isNaN(Number(qtyStr))) return;
    
    await ((supabase.from("purchase_requests") as any) as any).insert({ 
      ingredient_id: ingredientId,
      property_id: numPropertyId,
      requested_qty: Number(qtyStr),
      status: "chef_requested",
      request_source: "chef"
    } as any);
  };

  const handleMarkDishPrepared = async (dishName: string, quantity: number) => {
    // Manual fallback deduction from the Chef mock screen
    const recipe = availableRecipes.find((r) => r.name === dishName);
    if (!recipe) return;

    for (const item of recipe.ingredients) {
      await ((supabase.from("stock_transactions") as any) as any).insert({ 
        ingredient_id: item.id,
        transaction_type: "consume",
        quantity: item.qty * quantity,
        property_id: numPropertyId,
        notes: `Consumed for ${dishName} (Manual Chef Entry)`,
      });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <main className="p-6">
        <ChefView
          currentIngredients={currentIngredients as any}
          stockRows={stockRows as any}
          recentConsumptionEntries={recentConsumptionEntries as any}
          availableRecipes={availableRecipes as any}
          emptyMessage="No ingredients found for this property."
          onRaiseRequest={handleRaiseRequest}
          onMarkDishPrepared={handleMarkDishPrepared}
        />
      </main>
    </div>
  );
}
