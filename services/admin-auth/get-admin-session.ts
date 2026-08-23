import { cookies } from "next/headers";

import type { AdminSessionResult } from "@/features/admin-auth/types";
import { hasSupabaseAuthCookies } from "@/features/admin-auth/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseEnvironment } from "@/lib/supabase/shared";

export async function getAdminSession(): Promise<AdminSessionResult> {
  const environment = getSupabaseEnvironment();

  if (!environment.isConfigured) {
    return {
      state: "unauthenticated",
      user: null,
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    const cookieStore = await cookies();
    const state = hasSupabaseAuthCookies(cookieStore.getAll())
      ? "expired"
      : "unauthenticated";

    return {
      state,
      user: null,
    };
  }

  return {
    state: "authenticated",
    user: data.user,
  };
}

