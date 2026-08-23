import { Sparkles, Tags } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function CategoriesEmptyState() {
  return (
    <Card className="border-dashed border-border/80 bg-background/80 shadow-none">
      <CardContent className="flex flex-col items-start gap-4 p-6">
        <div className="flex size-14 items-center justify-center rounded-[1.4rem] bg-primary/10 text-primary">
          <Tags className="size-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-card-foreground">Nenhuma categoria cadastrada</h3>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Crie a primeira categoria para comecar a organizar o cardapio do restaurante. Assim que
            houver itens nela, ela podera aparecer no cardapio publico.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-2 text-sm text-foreground">
          <Sparkles className="size-4 text-accent-foreground" />
          O formulario acima ja esta pronto para a primeira criacao.
        </div>
      </CardContent>
    </Card>
  );
}
