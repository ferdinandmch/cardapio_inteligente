import { createSupabaseServerClient } from "@/lib/supabase/server";
import { toComparableCategoryName } from "@/features/admin-categories/validation";

type RestaurantContext = {
  id: number;
  slug: string;
  name: string;
};

type CategoryRecord = {
  id: number;
  name: string;
  sort_order: number;
};

export async function getAdminRestaurantContext() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurants")
    .select("id, slug, name")
    .eq("is_active", true)
    .order("id", { ascending: true })
    .limit(1);

  if (error) {
    throw new Error("Nao foi possivel carregar o contexto administrativo do restaurante.");
  }

  const restaurant = data?.[0] as RestaurantContext | undefined;

  if (!restaurant) {
    throw new Error("Nenhum restaurante operacional foi encontrado para a area administrativa.");
  }

  return { supabase, restaurant };
}

export async function findCategoryConflict(
  restaurantId: number,
  name: string,
  excludeCategoryId?: string,
) {
  const { supabase } = await getAdminRestaurantContext();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name")
    .eq("restaurant_id", restaurantId);

  if (error) {
    throw new Error("Nao foi possivel validar duplicidade de categoria.");
  }

  return (data ?? []).find((category) => {
    if (excludeCategoryId && String(category.id) === excludeCategoryId) {
      return false;
    }

    return toComparableCategoryName(category.name) === toComparableCategoryName(name);
  });
}

export async function getNextCategorySortOrder(restaurantId: number) {
  const { supabase } = await getAdminRestaurantContext();
  const { data, error } = await supabase
    .from("categories")
    .select("sort_order")
    .eq("restaurant_id", restaurantId)
    .order("sort_order", { ascending: false })
    .limit(1);

  if (error) {
    throw new Error("Nao foi possivel definir a ordem da nova categoria.");
  }

  const currentMax = data?.[0]?.sort_order ?? -1;
  return currentMax + 1;
}

export async function getCategoryForRestaurant(
  restaurantId: number,
  categoryId: string,
) {
  const { supabase } = await getAdminRestaurantContext();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, sort_order")
    .eq("restaurant_id", restaurantId)
    .eq("id", categoryId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as CategoryRecord;
}
