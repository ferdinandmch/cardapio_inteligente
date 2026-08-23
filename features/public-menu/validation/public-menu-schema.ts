import type {
  RawMenuCategoryRow,
  RawMenuItemRow,
  RawMenuRestaurantRow,
} from "@/features/public-menu/types/public-menu";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRawMenuItem(value: unknown): value is RawMenuItemRow {
  return (
    isObject(value) &&
    typeof value.name === "string" &&
    "price" in value &&
    typeof value.is_available === "boolean" &&
    typeof value.is_active === "boolean"
  );
}

function isRawMenuCategory(value: unknown): value is RawMenuCategoryRow {
  return (
    isObject(value) &&
    typeof value.name === "string" &&
    typeof value.is_active === "boolean" &&
    Array.isArray(value.menu_items) &&
    value.menu_items.every(isRawMenuItem)
  );
}

export function isRawMenuRestaurant(value: unknown): value is RawMenuRestaurantRow {
  return (
    isObject(value) &&
    typeof value.name === "string" &&
    typeof value.slug === "string" &&
    typeof value.whatsapp_phone === "string" &&
    (value.menu_status === "published" ||
      value.menu_status === "temporarily_unavailable") &&
    typeof value.is_active === "boolean" &&
    Array.isArray(value.categories) &&
    value.categories.every(isRawMenuCategory)
  );
}

export function assertRawMenuRestaurant(
  value: unknown,
): asserts value is RawMenuRestaurantRow {
  if (!isRawMenuRestaurant(value)) {
    throw new Error("Unexpected public menu payload.");
  }
}
