import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin-auth/login-form";
import { LoginShell } from "@/components/admin-auth/login-shell";
import { SessionExpiredBanner } from "@/components/admin-auth/session-expired-banner";
import type { AdminLoginActionState } from "@/features/admin-auth/types";
import { parseAdminLoginReason, sanitizeAdminNextPath } from "@/features/admin-auth/validation";
import { getAdminSession } from "@/services/admin-auth/get-admin-session";
import { signInAdmin } from "@/services/admin-auth/sign-in-admin";

export const metadata: Metadata = {
  title: "Login Admin",
  description: "Acesso administrativo do sistema de cardapio.",
};

type LoginPageProps = {
  searchParams: Promise<{
    next?: string;
    reason?: string;
  }>;
};

export default async function AdminLoginPage({
  searchParams,
}: LoginPageProps) {
  const params = await searchParams;
  const nextPath = sanitizeAdminNextPath(params.next);
  const reason = parseAdminLoginReason(params.reason);
  const session = await getAdminSession();

  if (session.state === "authenticated") {
    redirect(nextPath);
  }

  async function loginAction(
    _previousState: AdminLoginActionState,
    formData: FormData,
  ) {
    "use server";

    const result = await signInAdmin(formData);

    if (result.status === "success") {
      redirect(nextPath);
    }

    return result;
  }

  return (
    <LoginShell banner={reason === "session-expired" ? <SessionExpiredBanner /> : null}>
      <LoginForm action={loginAction} />
    </LoginShell>
  );
}

