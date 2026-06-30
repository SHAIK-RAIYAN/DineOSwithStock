"use client";

import { useMemo } from "react";
import StoreKeeperView from "@/components/stockroom/StoreKeeperView";
import { useStockStore } from "@/lib/store/stockStore";
import { useAuthStore } from "@/lib/store/authStore";
import { getStock, getTransactionRows } from "@/lib/stockroom/stockUtils";
import { supabase } from "@/lib/supabase/client";

export default function StoreKeeperPage() {
  const { propertyId } = useAuthStore();
  const numPropertyId = propertyId || "1";
  const ingredients = useStockStore((state) => state.ingredients);
  const stockTransactions = useStockStore((state) => state.stockTransactions);
  const purchaseRequests = useStockStore((state) => state.purchaseRequests);

  // Filter for current property
  const currentIngredients = useMemo(() => {
    return ingredients.filter((i) => i.property_id === numPropertyId);
  }, [ingredients, numPropertyId]);

  const stockRows = useMemo(() => {
    return currentIngredients.map((ingredient) => {
      const stock = getStock(stockTransactions as any, ingredient.id, numPropertyId);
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

  const ledgerEntries = useMemo(() => {
    return getTransactionRows(stockTransactions as any, currentIngredients as any, numPropertyId);
  }, [stockTransactions, currentIngredients, numPropertyId]);

  const chefRequests = useMemo(() => {
    return purchaseRequests
      .filter(
        (r) =>
          r.property_id === numPropertyId &&
          r.status === "CHEF_REQUESTED" &&
          r.request_source === "CHEF"
      )
      .map((r) => {
        const ingredient = ingredients.find((i) => i.id === r.ingredient_id);
        return {
          id: r.id,
          ingredientId: r.ingredient_id,
          name: ingredient?.name || "Unknown",
          property: "Default Property",
          propertyId: r.property_id,
          qty: r.requested_qty,
          status: r.status,
          requestedBy: r.requested_by,
        };
      });
  }, [purchaseRequests, numPropertyId, ingredients]);

  const orderedRequests = useMemo(() => {
    return purchaseRequests
      .filter(
        (r) =>
          r.property_id === numPropertyId && r.status === "ORDERED_BY_PURCHASE_MANAGER"
      )
      .map((r) => {
        const ingredient = ingredients.find((i) => i.id === r.ingredient_id);
        return {
          id: r.id,
          ingredientId: r.ingredient_id,
          name: ingredient?.name || "Unknown",
          property: "Default Property",
          propertyId: r.property_id,
          qty: r.requested_qty,
          status: r.status,
        };
      });
  }, [purchaseRequests, numPropertyId, ingredients]);

  const handleIssueMovement = async (form: any) => {
    await ((supabase.from("stock_transactions") as any) as any).insert({ /* @ts-ignore */ 
      ingredient_id: form.ingredientId,
      transaction_type: form.type,
      quantity: Number(form.qty),
      property_id: numPropertyId,
      notes: "Manual entry by Store Keeper",
    });
  };

  const handleReceiveOrderedRequest = async (requestId: string) => {
    const request = purchaseRequests.find((r) => r.id === requestId);
    if (!request) return;

    await ((supabase.from("purchase_requests") as any) as any).update({ /* @ts-ignore */  status: "RECEIVED_BY_STORE" } as any).eq("id", requestId);
    await ((supabase.from("stock_transactions") as any) as any).insert({ /* @ts-ignore */ 
      ingredient_id: request.ingredient_id,
      transaction_type: "RECEIVE",
      quantity: request.requested_qty,
      property_id: numPropertyId,
      notes: "Received from Purchase Order",
    });
  };

  const handleIssueChefRequest = async (requestId: string, ingredientId: string, qty: number) => {
    await ((supabase.from("purchase_requests") as any) as any).update({ /* @ts-ignore */  status: "ISSUED_TO_KITCHEN" } as any).eq("id", requestId);
    await ((supabase.from("stock_transactions") as any) as any).insert({ /* @ts-ignore */ 
      ingredient_id: ingredientId,
      transaction_type: "ISSUE",
      quantity: qty,
      property_id: numPropertyId,
      notes: "Issued to kitchen per request",
    });
  };

  const handleForwardRequestToManager = async (requestId: string) => {
    await ((supabase.from("purchase_requests") as any) as any).update({ /* @ts-ignore */  status: "PENDING_MANAGER_APPROVAL" } as any).eq("id", requestId);
  };

  const handleRaiseRequest = async (ingredientId: string) => {
    // Basic logic to prompt for qty
    const qtyStr = window.prompt("Enter quantity to request from manager:");
    if (!qtyStr || isNaN(Number(qtyStr))) return;
    
    await ((supabase.from("purchase_requests") as any) as any).insert({ /* @ts-ignore */ 
      ingredient_id: ingredientId,
      property_id: numPropertyId,
      requested_qty: Number(qtyStr),
      status: "PENDING_MANAGER_APPROVAL",
      request_source: "STORE_ROOM",
      requested_by: "Store Keeper",
      created_by_role: "Store Keeper"
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <main className="p-6">
        <StoreKeeperView
          currentIngredients={currentIngredients as any}
          stockRows={stockRows as any}
          ledgerEntries={ledgerEntries as any}
          chefRequests={chefRequests as any}
          orderedRequests={orderedRequests as any}
          emptyMessage="No ingredients found for this property."
          onIssueMovement={handleIssueMovement}
          onReceiveOrderedRequest={handleReceiveOrderedRequest}
          onIssueChefRequest={handleIssueChefRequest}
          onForwardRequestToManager={handleForwardRequestToManager}
          onRaiseRequest={handleRaiseRequest}
        />
      </main>
    </div>
  );
}
