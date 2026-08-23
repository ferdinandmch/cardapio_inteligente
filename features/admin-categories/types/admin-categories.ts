export type AdminCategoryListItem = {
  id: string;
  name: string;
  sortOrder: number;
  linkedItemsCount: number;
};

export type AdminCategoriesPageState = "ready" | "empty";

export type AdminCategoriesViewModel = {
  restaurantId: string;
  restaurantSlug: string;
  categories: AdminCategoryListItem[];
  state: AdminCategoriesPageState;
};

export type AdminCategoryOperation = "create" | "edit" | "delete";

export type AdminCategoryActionStatus =
  | "idle"
  | "success"
  | "error"
  | "no_change";

export type AdminCategoryActionErrorType =
  | "field_validation"
  | "conflict"
  | "temporary_failure";

export type AdminCategoryActionState = {
  status: AdminCategoryActionStatus;
  operation: AdminCategoryOperation | null;
  errorType?: AdminCategoryActionErrorType;
  message?: string;
  fieldErrors?: {
    name?: string[];
    confirmation?: string[];
  };
  values: {
    name: string;
  };
  categoryId?: string;
};

export type AdminCategoryFeedback = {
  tone: "success" | "error" | "info";
  title: string;
  message: string;
};

export const ADMIN_CATEGORY_ACTION_INITIAL_STATE: AdminCategoryActionState = {
  status: "idle",
  operation: null,
  values: {
    name: "",
  },
};
