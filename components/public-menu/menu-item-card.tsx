import Image from "next/image";
import { ImageOff, Tag } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { PublicMenuItem } from "@/features/public-menu/types/public-menu";
import { cn } from "@/lib/utils";

type MenuItemCardProps = {
  item: PublicMenuItem;
};

function ItemFallback() {
  return (
    <div className="flex h-full min-h-36 w-full flex-col items-center justify-center gap-2 rounded-[1.4rem] border border-dashed border-border/80 bg-muted/70 text-center text-muted-foreground">
      <ImageOff className="size-5" />
      <span className="text-xs font-medium uppercase tracking-[0.18em]">Sem imagem</span>
    </div>
  );
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <Card
      className={cn(
        "overflow-hidden border-white/60 bg-card/90 transition-transform duration-300",
        item.isAvailable ? "hover:-translate-y-0.5" : "opacity-85",
      )}
    >
      <CardContent className="flex flex-col gap-5 p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_9rem] sm:items-start">
          <div className="min-w-0 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-2">
                <h3 className="text-pretty min-w-0 text-xl font-semibold text-foreground">
                  {item.name}
                </h3>
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Tag className="size-4" />
                  {item.price}
                </div>
              </div>
              {!item.isAvailable ? (
                <Badge
                  variant="outline"
                  className="shrink-0 border-destructive/20 bg-destructive/10 text-destructive"
                >
                  Indisponivel
                </Badge>
              ) : null}
            </div>
            {item.description ? (
              <p className="text-pretty break-words text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            ) : null}
          </div>
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-[1.4rem] bg-secondary/60">
              {item.imageUrl ? (
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  width={320}
                  height={240}
                  className="h-36 w-full object-cover sm:h-32"
                  unoptimized
                />
              ) : (
                <ItemFallback />
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
