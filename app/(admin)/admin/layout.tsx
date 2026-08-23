import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdminSession } from "@/services/admin-auth/require-admin-session";
import { signOutAdmin } from "@/services/admin-auth/sign-out-admin";

export const metadata: Metadata = {
  title: "Admin",
  description: "Painel administrativo do sistema de cardapio.",
};

type AdminLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const user = await requireAdminSession("/admin");

  async function logoutAction() {
    "use server";

    await signOutAdmin();
    redirect("/admin/login");
  }

  return (
    <main className="page-shell min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <Card className="border-white/60 bg-card/90">
          <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <ShieldCheck className="size-5" />
              </div>
              <div className="space-y-2">
                <CardTitle>Painel administrativo</CardTitle>
                <CardDescription>
                  Sessao ativa como <span className="font-semibold text-foreground">{user.email}</span>.
                </CardDescription>
              </div>
            </div>
            <form action={logoutAction}>
              <Button type="submit" variant="secondary" className="gap-2">
                <LogOut className="size-4" />
                Sair
              </Button>
            </form>
          </CardHeader>
        </Card>
        <Card className="border-white/60 bg-card/90">
          <CardContent className="p-6">{children}</CardContent>
        </Card>
      </div>
    </main>
  );
}

