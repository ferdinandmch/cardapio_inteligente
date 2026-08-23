import { z } from "zod";

import type { AdminLoginReason } from "@/features/admin-auth/types";

export const adminLoginSchema = z.object({
  email: z.email("Informe um email valido."),
  password: z
    .string()
    .min(1, "Informe a senha."),
});

function isSafeInternalAdminPath(path: string) {
  return path.startsWith("/admin") && !path.startsWith("/admin/login") && !path.startsWith("//");
}

export function sanitizeAdminNextPath(path: string | null | undefined) {
  if (!path || !isSafeInternalAdminPath(path)) {
    return "/admin";
  }

  return path;
}

export function parseAdminLoginReason(value: string | null | undefined): AdminLoginReason {
  if (value === "session-expired") {
    return value;
  }

  return null;
}

export function hasSupabaseAuthCookies(cookies: Array<{ name: string }>) {
  return cookies.some((cookie) => /^sb-.*auth-token/.test(cookie.name));
}

