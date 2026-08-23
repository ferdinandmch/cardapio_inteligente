import { redirect } from "next/navigation";

import { getAdminSession } from "@/services/admin-auth/get-admin-session";
import { sanitizeAdminNextPath } from "@/features/admin-auth/validation";

export async function requireAdminSession(nextPath: string) {
  const session = await getAdminSession();

  if (session.state === "authenticated" && session.user) {
    return session.user;
  }

  const safeNextPath = sanitizeAdminNextPath(nextPath);
  const reason =
    session.state === "expired" ? "&reason=session-expired" : "";

  redirect(`/admin/login?next=${encodeURIComponent(safeNextPath)}${reason}`);
}

