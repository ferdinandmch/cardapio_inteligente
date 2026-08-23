export type RestaurantMenuStatus = "published" | "temporarily_unavailable";

export type PublicMenuPageState =
  | "ready"
  | "empty"
  | "temporarily_unavailable"
  | "not_found";

export type PublicMenuItem = {
  id: string;
  name: string;
  price: string;
  description?: string;
  imageUrl?: string;
  isAvailable: boolean;
};

export type PublicMenuCategory = {
  id: string;
  name: string;
  sortOrder: number;
  items: PublicMenuItem[];
};

export type PublicMenuRestaurant = {
  id: string;
  name: string;
  slug: string;
  whatsappPhone: string;
  menuStatus: RestaurantMenuStatus;
};

export type PublicMenuViewModel = {
  state: PublicMenuPageState;
  restaurant: PublicMenuRestaurant | null;
  categories: PublicMenuCategory[];
};

export type RawMenuRestaurantRow = {
  id: number | string;
  name: string;
  slug: string;
  whatsapp_phone: string;
  menu_status: RestaurantMenuStatus;
  is_active: boolean;
  categories?: RawMenuCategoryRow[] | null;
};

export type RawMenuCategoryRow = {
  id: number | string;
  name: string;
  sort_order: number | null;
  is_active: boolean;
  menu_items?: RawMenuItemRow[] | null;
};

export type RawMenuItemRow = {
  id: number | string;
  name: string;
  description: string | null;
  price: number | string;
  image_url: string | null;
  is_available: boolean;
  is_active: boolean;
  sort_order: number | null;
};
