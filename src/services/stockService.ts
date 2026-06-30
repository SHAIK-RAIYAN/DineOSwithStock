import { supabase } from "@/lib/supabase/client";
import type {
  DishRecord,
  IngredientRecord,
  LoggedInUser,
  PropertyRecord,
  RecipeRecord,
  RoleIngredient,
  TransactionType,
  UserRecord,
} from "@/types/stockroom";

export type DashboardSourceData = {
  properties: PropertyRecord[];
  ingredients: IngredientRecord[];
  transactions: Array<Record<string, unknown>>;
  requests: Array<Record<string, unknown>>;
  dishes: DishRecord[];
  recipes: RecipeRecord[];
};

export type StockTransactionInput = {
  ingredientId: string;
  propertyId: string;
  type: TransactionType;
  quantity: number;
  notes: string;
};

export type PurchaseRequestInput = {
  ingredientId: string;
  propertyId: string;
  requestedQty: number;
  status: string;
  requestedBy: string;
  requestSource: string;
  createdByRole: string;
  notes: string;
};

export type CreateUserInput = {
  name: string;
  role: string;
  subRole: string;
  password: string;
  propertyId: string;
  ingredientNames: string[];
};

const throwIfError = (error: { message?: string } | null | undefined) => {
  if (error) {
    throw error;
  }
};

export const fetchUsers = async (): Promise<UserRecord[]> => {
  const { data, error } = await ((((supabase.from("users") as any) as any) as any) as any).select("*");
  throwIfError(error);
  return (data ?? [] as any) as UserRecord[];
};

export const fetchProperties = async (): Promise<PropertyRecord[]> => {
  const { data, error } = await ((((supabase.from("properties") as any) as any) as any) as any).select("id, property_name:name");
  throwIfError(error);
  return (data ?? [] as any) as PropertyRecord[];
};

export const fetchDashboardData = async (): Promise<DashboardSourceData> => {
  const [propertiesResult, ingredientsResult, transactionsResult, requestsResult, dishesResult, recipesResult] = await Promise.all([
    ((supabase.from("properties") as any) as any).select("id, property_name:name").order("name"),
    ((supabase.from("ingredients") as any) as any).select("*").order("name"),
    ((supabase.from("stock_transactions") as any) as any).select("*").order("id", { ascending: false }),
    ((supabase.from("purchase_requests") as any) as any).select("*").order("id", { ascending: false }),
    ((supabase.from("menu_items") as any) as any).select("id, dish_name:name").order("name"),
    ((supabase.from("recipe_bom") as any) as any).select("id, dish_id:menu_item_id, ingredient_id, quantity_required").order("menu_item_id"),
  ] as any);

  throwIfError(propertiesResult.error);
  throwIfError(ingredientsResult.error);
  throwIfError(transactionsResult.error);
  throwIfError(requestsResult.error);
  throwIfError(dishesResult.error);
  throwIfError(recipesResult.error);

  return {
    properties: (propertiesResult.data ?? [] as any) as PropertyRecord[],
    ingredients: (ingredientsResult.data ?? [] as any) as IngredientRecord[],
    transactions: (transactionsResult.data ?? [] as any) as Array<Record<string, unknown>>,
    requests: (requestsResult.data ?? [] as any) as Array<Record<string, unknown>>,
    dishes: (dishesResult.data ?? [] as any) as DishRecord[],
    recipes: (recipesResult.data ?? [] as any) as RecipeRecord[],
  };
};

export const fetchRoleIngredients = async (user: LoggedInUser | null, propertyId: string | null) => {
  return [] as RoleIngredient[];
};

export const createStockTransaction = async (input: StockTransactionInput) => {
  const { error } = await ((((supabase.from("stock_transactions") as any) as any) as any) as any).insert([
    {
      ingredient_id: input.ingredientId,
      property_id: input.propertyId,
      transaction_type: input.type,
      quantity: input.quantity,
      notes: input.notes,
    },
  ] as any);

  throwIfError(error);
};

export const createPurchaseRequest = async (input: PurchaseRequestInput) => {
  const { error } = await ((((supabase.from("purchase_requests") as any) as any) as any) as any).insert([
    {
      ingredient_id: input.ingredientId,
      property_id: input.propertyId,
      requested_qty: input.requestedQty,
      status: input.status,
      requested_by: input.requestedBy || null,
      request_source: input.requestSource,
      notes: input.notes,
    },
  ] as any);

  throwIfError(error);
};

export const createUser = async (input: CreateUserInput) => {
  // Mocking organization_id with an empty UUID or defaulting to one if we had context
  const mockOrgId = "00000000-0000-0000-0000-000000000000";
  const { data: userData, error: userError } = await ((supabase.from("users") as any) as any)
    .insert([
      {
        name: input.name,
        role: input.role,
        pin_hash: input.password, // Pin hash mocked
        organization_id: mockOrgId,
      },
    ] as any)
    .select("*")
    .single();

  throwIfError(userError);

  const user = userData as any as UserRecord;
  return user;
};

export const approvePurchaseRequest = async (requestId: string) => {
  const { error } = await ((((supabase.from("purchase_requests") as any) as any) as any) as any).update({ status: "approved_by_manager" } as any).eq("id", requestId);
  throwIfError(error);
};

export const convertRequestToVendorOrder = async (requestId: string) => {
  const { error } = await ((((supabase.from("purchase_requests") as any) as any) as any) as any).update({ status: "ordered_by_purchase_manager" } as any).eq("id", requestId);
  throwIfError(error);
};

export const receivePurchaseRequest = async (requestId: string, ingredientId: string, propertyId: string, quantity: number) => {
  const [transactionResult, requestResult] = await Promise.all([
    ((supabase.from("stock_transactions") as any) as any).insert([
      {
        ingredient_id: ingredientId,
        property_id: propertyId,
        transaction_type: "receive",
        quantity,
        notes: `Received into storeroom against purchase request #${requestId}`,
      },
    ] as any),
    ((supabase.from("purchase_requests") as any) as any).update({ status: "received_by_store" } as any).eq("id", requestId),
  ] as any);

  throwIfError(transactionResult.error);
  throwIfError(requestResult.error);
};

export const issueChefRequest = async (requestId: string, ingredientId: string, propertyId: string, quantity: number) => {
  const [transactionResult, requestResult] = await Promise.all([
    ((supabase.from("stock_transactions") as any) as any).insert([
      {
        ingredient_id: ingredientId,
        property_id: propertyId,
        transaction_type: "issue",
        quantity,
        notes: `Issued to kitchen for chef request #${requestId}`,
      },
    ] as any),
    ((supabase.from("purchase_requests") as any) as any).update({ 
      status: "issued_by_store",
      request_source: "store_room",
    } as any).eq("id", requestId),
  ] as any);

  throwIfError(transactionResult.error);
  throwIfError(requestResult.error);
};

export const forwardRequestToManager = async (requestId: string) => {
  const { error } = await ((supabase.from("purchase_requests") as any) as any)
    .update({ 
      status: "pending_manager_approval",
      request_source: "store_room",
      notes: "Store room forwarded shortage to manager",
    } as any)
    .eq("id", requestId);
  throwIfError(error);
};

export const issueReceivedRequest = async (requestId: string, ingredientId: string, propertyId: string, quantity: number) => {
  const [transactionResult, requestResult] = await Promise.all([
    ((supabase.from("stock_transactions") as any) as any).insert([
      {
        ingredient_id: ingredientId,
        property_id: propertyId,
        transaction_type: "issue",
        quantity,
        notes: `Issued to kitchen after purchase request #${requestId}`,
      },
    ] as any),
    ((supabase.from("purchase_requests") as any) as any).update({ status: "issued_to_kitchen" } as any).eq("id", requestId),
  ] as any);

  throwIfError(transactionResult.error);
  throwIfError(requestResult.error);
};

