"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSupabaseEnvironment } from "@/lib/supabase/shared";
import { getDevelopmentFixtureContact } from "@/services/public-menu/dev-fixtures";

export async function getPublicMenuContact(slug: string): Promise<string | null> {
  const environment = getSupabaseEnvironment();

  if (!environment.isConfigured) {
    return getDevelopmentFixtureContact(slug);
  }

  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("restaurants")
    .select("whatsapp_phone")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) {
    return null;
  }

  return data?.whatsapp_phone ?? null;
}
