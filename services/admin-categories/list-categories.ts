import type { AdminCategoriesViewModel } from "@/features/admin-categories/types";
import { getAdminRestaurantContext } from "@/services/admin-categories/shared";

type CategoryRow = {
  id: number;
  name: string;
  sort_order: number;
};

type MenuItemRow = {
  category_id: number;
};

export async function listCategories(): Promise<AdminCategoriesViewModel> {
  const { supabase, restaurant } = await getAdminRestaurantContext();

  const { data: categories, error: categoriesError } = await supabase
    .from("categories")
    .select("id, name, sort_order")
    .eq("restaurant_id", restaurant.id)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });

  if (categoriesError) {
    throw new Error("Nao foi possivel carregar as categorias do restaurante.");
  }

  const categoryRows = (categories ?? []) as CategoryRow[];

  if (categoryRows.length === 0) {
    return {
      restaurantId: String(restaurant.id),
      restaurantSlug: restaurant.slug,
      categories: [],
      state: "empty",
    };
  }

  const categoryIds = categoryRows.map((category) => category.id);
  const { data: menuItems, error: menuItemsError } = await supabase
    .from("menu_items")
    .select("category_id")
    .in("category_id", categoryIds);

  if (menuItemsError) {
    throw new Error("Nao foi possivel carregar o contexto de itens vinculados.");
  }

  const linkedItemsCountByCategory = ((menuItems ?? []) as MenuItemRow[]).reduce<
    Record<number, number>
  >((accumulator, item) => {
    accumulator[item.category_id] = (accumulator[item.category_id] ?? 0) + 1;
    return accumulator;
  }, {});

  return {
    restaurantId: String(restaurant.id),
    restaurantSlug: restaurant.slug,
    state: "ready",
    categories: categoryRows.map((category) => ({
      id: String(category.id),
      name: category.name,
      sortOrder: category.sort_order,
      linkedItemsCount: linkedItemsCountByCategory[category.id] ?? 0,
    })),
  };
}
