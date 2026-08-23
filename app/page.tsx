import type { Metadata } from "next";
import { ArrowRight, CircleAlert, Eye, LayoutList } from "lucide-react";

import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Ambiente de Teste",
  description: "Links locais para validar os cenarios da feature de cardapio publico.",
};

const scenarios = [
  {
    href: "/demo-restaurante",
    title: "Cardapio principal",
    description: "Valida categorias, cards, item indisponivel, fallback sem imagem e CTA fixa.",
    icon: Eye,
  },
  {
    href: "/demo-vazio",
    title: "Cardapio vazio",
    description: "Confere a mensagem amigavel para restaurante sem itens visiveis.",
    icon: LayoutList,
  },
  {
    href: "/demo-indisponivel",
    title: "Temporariamente indisponivel",
    description: "Verifica o estado de indisponibilidade temporaria com contato acessivel.",
    icon: CircleAlert,
  },
  {
    href: "/demo-erro",
    title: "Estado de erro",
    description: "Reproduz a tela de erro com tentativa novamente e CTA de WhatsApp.",
    icon: CircleAlert,
  },
  {
    href: "/nao-existe",
    title: "Slug inexistente",
    description: "Abre o estado de cardapio nao encontrado para validar a navegacao.",
    icon: ArrowRight,
  },
] as const;

export default function HomePage() {
  return (
    <main className="page-shell min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,250,244,0.94),rgba(247,229,208,0.92))] p-6 shadow-[var(--shadow-soft)] sm:p-8">
          <div className="absolute -top-16 right-0 size-40 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 size-32 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Ambiente local
            </p>
            <div className="flex flex-col gap-3">
              <h1 className="text-balance max-w-[12ch] text-5xl font-semibold leading-[0.92] text-foreground sm:text-6xl">
                Testes do cardapio publico
              </h1>
              <p className="text-pretty max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                Use estes atalhos para abrir rapidamente cada estado da primeira feature sem
                precisar digitar os slugs manualmente.
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-4">
          {scenarios.map((scenario) => {
            const Icon = scenario.icon;

            return (
              <Card key={scenario.href} className="border-white/60 bg-card/90">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <CardTitle>{scenario.title}</CardTitle>
                      <CardDescription>{scenario.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <LinkButton href={scenario.href} className="gap-2">
                    Abrir cenario
                    <ArrowRight className="size-4" />
                  </LinkButton>
                </CardContent>
              </Card>
            );
          })}
        </section>
      </div>
    </main>
  );
}
