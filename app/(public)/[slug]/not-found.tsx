import { SearchX } from "lucide-react";

import { LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4 py-8">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
            <SearchX className="size-5" />
          </div>
          <CardTitle>Cardapio nao encontrado</CardTitle>
          <CardDescription>
            Este link nao corresponde a um restaurante publicado ou o cardapio nao esta mais disponivel.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <LinkButton href="/" variant="secondary">
            Voltar ao inicio
          </LinkButton>
        </CardContent>
      </Card>
    </main>
  );
}
