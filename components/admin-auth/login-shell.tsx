import type { ReactNode } from "react";
import { LockKeyhole } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type LoginShellProps = {
  children: ReactNode;
  banner?: ReactNode;
};

export function LoginShell({ children, banner }: LoginShellProps) {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
      <div className="w-full max-w-md">
        <Card className="border-white/60 bg-card/90">
          <CardHeader>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <LockKeyhole className="size-5" />
            </div>
            <CardTitle>Acesso administrativo</CardTitle>
            <CardDescription>
              Entre com o email e a senha do dono do restaurante para acessar o
              painel.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {banner}
            {children}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

