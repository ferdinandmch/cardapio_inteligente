import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MenuPageShell } from "@/components/public-menu/menu-page-shell";
import { MenuEmptyState } from "@/components/public-menu/states/menu-empty-state";
import { MenuUnavailableState } from "@/components/public-menu/states/menu-unavailable-state";
import { WhatsAppCta } from "@/components/public-menu/whatsapp-cta";
import { getPublicMenu } from "@/services/public-menu/get-public-menu";

type MenuPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: MenuPageProps): Promise<Metadata> {
  const { slug } = await params;
  const menu = await getPublicMenu(slug);

  if (!menu.restaurant) {
    return {
      title: "Cardapio nao encontrado",
      description: "Este cardapio publico nao esta disponivel.",
    };
  }

  return {
    title: menu.restaurant.name,
    description: `Cardapio publico de ${menu.restaurant.name}.`,
  };
}

export default async function MenuPage({ params }: MenuPageProps) {
  const { slug } = await params;
  const menu = await getPublicMenu(slug);

  if (menu.state === "not_found" || !menu.restaurant) {
    notFound();
  }

  if (menu.state === "temporarily_unavailable") {
    return (
      <main className="page-shell min-h-screen px-4 py-6 sm:px-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 pb-32">
          <MenuUnavailableState restaurant={menu.restaurant} />
        </div>
        <WhatsAppCta phone={menu.restaurant.whatsappPhone} />
      </main>
    );
  }

  if (menu.state === "empty") {
    return (
      <main className="page-shell min-h-screen px-4 py-6 sm:px-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 pb-32">
          <MenuEmptyState restaurant={menu.restaurant} />
        </div>
        <WhatsAppCta phone={menu.restaurant.whatsappPhone} />
      </main>
    );
  }

  return <MenuPageShell restaurant={menu.restaurant} categories={menu.categories} />;
}
