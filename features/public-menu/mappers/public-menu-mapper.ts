import type {
  PublicMenuCategory,
  PublicMenuItem,
  PublicMenuRestaurant,
  PublicMenuViewModel,
  RawMenuCategoryRow,
  RawMenuItemRow,
  RawMenuRestaurantRow,
} from "@/features/public-menu/types/public-menu";

function toSortedItems(items: RawMenuItemRow[]): PublicMenuItem[] {
  return items
    .filter((item) => item.is_active)
    .sort((left, right) => {
      const orderDifference = (left.sort_order ?? 0) - (right.sort_order ?? 0);
      if (orderDifference !== 0) return orderDifference;
      return left.name.localeCompare(right.name, "pt-BR");
    })
    .map((item) => ({
      id: String(item.id),
      name: item.name,
      price: new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(Number(item.price)),
      description: item.description ?? undefined,
      imageUrl: item.image_url ?? undefined,
      isAvailable: item.is_available,
    }));
}

function toSortedCategories(categories: RawMenuCategoryRow[]): PublicMenuCategory[] {
  return categories
    .filter((category) => category.is_active)
    .map((category) => ({
      id: String(category.id),
      name: category.name,
      sortOrder: category.sort_order ?? 0,
      items: toSortedItems(category.menu_items ?? []),
    }))
    .filter((category) => category.items.length > 0)
    .sort((left, right) => {
      const orderDifference = left.sortOrder - right.sortOrder;
      if (orderDifference !== 0) return orderDifference;
      return left.name.localeCompare(right.name, "pt-BR");
    });
}

function toRestaurant(restaurant: RawMenuRestaurantRow): PublicMenuRestaurant {
  return {
    id: String(restaurant.id),
    name: restaurant.name,
    slug: restaurant.slug,
    whatsappPhone: restaurant.whatsapp_phone,
    menuStatus: restaurant.menu_status,
  };
}

export function normalizePublicMenu(
  restaurant: RawMenuRestaurantRow | null,
): PublicMenuViewModel {
  if (!restaurant || !restaurant.is_active) {
    return {
      state: "not_found",
      restaurant: null,
      categories: [],
    };
  }

  const normalizedRestaurant = toRestaurant(restaurant);

  if (restaurant.menu_status === "temporarily_unavailable") {
    return {
      state: "temporarily_unavailable",
      restaurant: normalizedRestaurant,
      categories: [],
    };
  }

  const categories = toSortedCategories(restaurant.categories ?? []);

  if (categories.length === 0) {
    return {
      state: "empty",
      restaurant: normalizedRestaurant,
      categories,
    };
  }

  return {
    state: "ready",
    restaurant: normalizedRestaurant,
    categories,
  };
}
