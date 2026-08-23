import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type MenuErrorStateProps = {
  onRetry?: () => void;
};

export function MenuErrorState({ onRetry }: MenuErrorStateProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle className="size-5" />
        </div>
        <CardTitle>Nao foi possivel exibir o cardapio</CardTitle>
        <CardDescription>
          Houve uma falha inesperada para carregar esta pagina. Tente novamente em instantes ou siga para o
          contato direto com o restaurante.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        {onRetry ? (
          <Button type="button" onClick={onRetry}>
            Tentar novamente
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
