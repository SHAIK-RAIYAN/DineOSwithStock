export type TransactionType = "receive" | "issue" | "consume" | "waste" | "adjust_add" | "adjust_remove";

export type PropertyRecord = {
  id: string;
  property_name: string;
};

export type IngredientRecord = {
  id: string;
  name: string;
  unit: string;
  par: number;
  par_level?: number;
  price: number;
  property_id: string;
};

export type Ingredient = IngredientRecord & {
  property: string;
};

export type Transaction = {
  id: string;
  ingredientId: string;
  type: TransactionType;
  qty: number;
  property: string;
  propertyId: string;
  notes: string;
};

export type RequestItem = {
  id: string;
  ingredientId: string;
  name: string;
  property: string;
  propertyId: string;
  qty: number;
  status: string;
  requestedBy: string;
  requestSource: string;
  createdByRole: string;
  notes: string;
};

export type FormState = {
  ingredientId: string;
  type: TransactionType;
  qty: string;
};

export type LoginCredentials = {
  role: string;
  username: string;
  password: string;
};

export type DashboardMetric = {
  label: string;
  value: string | number;
  accent: string;
  icon: string;
  hint: string;
};

export type RecipeIngredient = {
  id: string;
  name: string;
  qty: number;
  unit: string;
};

export type RecipeDefinition = {
  name: string;
  ingredients: RecipeIngredient[];
};

export type DishRecord = {
  id: string;
  dish_name: string;
};

export type RecipeRecord = {
  id: string;
  dish_id: string;
  ingredient_id: string;
  quantity_required: number;
};

export type UserRecord = {
  id: string;
  name: string;
  role: string;
  sub_role: string;
  password: string;
  property_id: string;
  created_at: string;
};

export type CreateUserInput = {
  name: string;
  role: string;
  subRole: string;
  password: string;
  propertyId: string;
  ingredientNames: string[];
};

export type LoggedInUser = {
  id: string;
  name: string;
  role: string;
  sub_role: string;
  property_id: string;
};

export type StockRow = {
  ingredient: Ingredient;
  stock: number;
  parLevel: number;
  isLow: boolean;
};

export type TransactionLedgerEntry = {
  id: string;
  ingredientName: string;
  qty: number;
  unit: string;
  property: string;
  type: TransactionType;
  notes: string;
};

export type ReconciliationSummary = {
  lowStockItems: number;
  pendingRequests: number;
  foodCost: number;
  approvedRequests: number;
  theoreticalConsumptionCost: number;
  actualConsumptionCost: number;
  wastageCost: number;
  variance: number;
};

export type RoleIngredient = {
  id: string;
  role: string;
  sub_role: string;
  ingredient_id: string;
  property_id: string;
};

export type DashboardSnapshot = {
  properties: PropertyRecord[];
  ingredients: Ingredient[];
  transactions: Transaction[];
  requests: RequestItem[];
  roleIngredients: RoleIngredient[];
  dishes: DishRecord[];
  recipes: RecipeRecord[];
};

export type DashboardMetrics = {
  lowStockItems: number;
  openRequests: number;
  pendingRequests: number;
  foodCost: number;
  approvedRequests: number;
  theoreticalConsumptionCost: number;
  actualConsumptionCost: number;
  wastageCost: number;
  variance: number;
};

export type DashboardMetricsSummary = DashboardMetrics;
