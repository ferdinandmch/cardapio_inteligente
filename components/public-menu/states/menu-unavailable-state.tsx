import { BellRing } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { PublicMenuRestaurant } from "@/features/public-menu/types/public-menu";

type MenuUnavailableStateProps = {
  restaurant: PublicMenuRestaurant;
};

export function MenuUnavailableState({ restaurant }: MenuUnavailableStateProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <BellRing className="size-5" />
        </div>
        <CardTitle>Cardapio temporariamente indisponivel</CardTitle>
        <CardDescription>
          {restaurant.name} esta com o cardapio fora do ar neste momento. Isso nao significa erro na
          pagina, apenas indisponibilidade temporaria.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm leading-6 text-muted-foreground">
          Use o WhatsApp para confirmar se o atendimento segue ativo ou quando o cardapio volta ao ar.
        </p>
      </CardContent>
    </Card>
  );
}
