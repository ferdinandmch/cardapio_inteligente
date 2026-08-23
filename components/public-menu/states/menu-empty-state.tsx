import { UtensilsCrossed } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { PublicMenuRestaurant } from "@/features/public-menu/types/public-menu";

type MenuEmptyStateProps = {
  restaurant: PublicMenuRestaurant;
};

export function MenuEmptyState({ restaurant }: MenuEmptyStateProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
          <UtensilsCrossed className="size-5" />
        </div>
        <CardTitle>{restaurant.name} esta sem itens disponiveis agora</CardTitle>
        <CardDescription>
          O cardapio continua publicado, mas nenhum item esta visivel neste momento. Voce pode entrar em
          contato pelo WhatsApp para confirmar horarios e opcoes do dia.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm leading-6 text-muted-foreground">
          Assim que houver novos itens ativos, eles aparecerao automaticamente nesta pagina.
        </p>
      </CardContent>
    </Card>
  );
}
