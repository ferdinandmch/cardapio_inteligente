"use client";

import { TriangleAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="flex flex-col gap-6">
      <CardHeader className="p-0">
        <CardTitle>Gerenciar categorias</CardTitle>
        <CardDescription>
          O painel nao conseguiu carregar esta area agora. Voce pode tentar novamente sem sair do
          fluxo.
        </CardDescription>
      </CardHeader>

      <Card className="border-white/60 bg-card/90">
        <CardContent className="flex flex-col gap-4 p-6">
          <Alert className="border-destructive/20 bg-destructive/10">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex size-10 items-center justify-center rounded-2xl bg-destructive/15 text-destructive">
                <TriangleAlert className="size-4" />
              </div>
              <div>
                <AlertTitle>Falha ao carregar categorias</AlertTitle>
                <AlertDescription>
                  Revise sua conexao e tente de novo. Se o problema continuar, recarregue a pagina.
                </AlertDescription>
              </div>
            </div>
          </Alert>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="button" onClick={reset}>
              Tentar novamente
            </Button>
            <Button type="button" variant="secondary" onClick={() => window.location.reload()}>
              Recarregar pagina
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
