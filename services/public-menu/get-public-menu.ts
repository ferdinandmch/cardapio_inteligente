import { cache } from "react";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseEnvironment } from "@/lib/supabase/shared";
import type { PublicMenuViewModel } from "@/features/public-menu/types/public-menu";
import { getDevelopmentFixture } from "@/services/public-menu/dev-fixtures";
import { normalizePublicMenuPayload } from "@/services/public-menu/normalize-public-menu";

async function fetchPublicMenu(slug: string): Promise<PublicMenuViewModel> {
  const environment = getSupabaseEnvironment();

  if (!environment.isConfigured) {
    if (process.env.NODE_ENV !== "production") {
      return normalizePublicMenuPayload(getDevelopmentFixture(slug));
    }

    throw new Error(environment.message);
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("restaurants")
    .select(
      `
        id,
        name,
        slug,
        whatsapp_phone,
        menu_status,
        is_active,
        categories (
          id,
          name,
          sort_order,
          is_active,
          menu_items (
            id,
            name,
            description,
            price,
            image_url,
            is_available,
            is_active,
            sort_order
          )
        )
      `,
    )
    .eq("slug", slug)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return normalizePublicMenuPayload(null);
    }

    throw new Error("Nao foi possivel carregar o cardapio publico.");
  }

  return normalizePublicMenuPayload(data);
}

export const getPublicMenu = cache(fetchPublicMenu);
