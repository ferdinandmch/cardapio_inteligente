import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseEnvironment } from "@/lib/supabase/shared";

export async function signOutAdmin() {
  const environment = getSupabaseEnvironment();

  if (!environment.isConfigured) {
    return;
  }

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
}

