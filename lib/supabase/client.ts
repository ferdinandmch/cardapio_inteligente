import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseEnvironment } from "@/lib/supabase/shared";

export function createSupabaseBrowserClient() {
  const environment = getSupabaseEnvironment();

  if (!environment.isConfigured) {
    throw new Error(environment.message);
  }

  return createBrowserClient(environment.url, environment.anonKey);
}
