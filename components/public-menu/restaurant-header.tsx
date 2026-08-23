import { MapPinned, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { PublicMenuRestaurant } from "@/features/public-menu/types/public-menu";

type RestaurantHeaderProps = {
  restaurant: PublicMenuRestaurant;
};

export function RestaurantHeader({ restaurant }: RestaurantHeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,250,244,0.94),rgba(247,229,208,0.92))] p-6 shadow-[var(--shadow-soft)] sm:p-8">
      <div className="absolute -top-16 right-0 size-40 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 size-32 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative flex flex-col gap-4">
        <Badge variant="secondary" className="self-start">
          <Sparkles className="mr-1.5 size-3.5" />
          Cardapio Publico
        </Badge>
        <div className="flex flex-col gap-3">
          <h1 className="text-balance max-w-[12ch] text-5xl font-semibold leading-[0.92] text-foreground sm:text-6xl">
            {restaurant.name}
          </h1>
          <p className="text-pretty max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Navegue pelas categorias, confira o que esta disponivel agora e fale com o restaurante
            sem sair da pagina.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <MapPinned className="size-3.5" />
          Link direto para o cardapio
        </div>
      </div>
    </header>
  );
}
