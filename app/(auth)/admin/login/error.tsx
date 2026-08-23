"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

import { Button, LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type LoginErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function LoginErrorPage({ error, reset }: LoginErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertTriangle className="size-5" />
          </div>
          <CardTitle>Falha ao abrir o login</CardTitle>
          <CardDescription>
            Nao foi possivel carregar esta tela agora. Tente novamente em instantes.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex gap-3 pt-0">
          <Button type="button" onClick={reset}>
            Tentar novamente
          </Button>
          <LinkButton href="/" variant="secondary">
            Voltar ao inicio
          </LinkButton>
        </CardContent>
      </Card>
    </main>
  );
}

