import type { RawMenuRestaurantRow } from "@/features/public-menu/types/public-menu";

const baseRestaurant = {
  id: 1,
  name: "Atelie do Sabor",
  whatsapp_phone: "5511999999999",
  is_active: true,
} as const;

const fixtures: Record<string, RawMenuRestaurantRow> = {
  "demo-restaurante": {
    ...baseRestaurant,
    slug: "demo-restaurante",
    menu_status: "published",
    categories: [
      {
        id: 11,
        name: "Entradas",
        sort_order: 1,
        is_active: true,
        menu_items: [
          {
            id: 111,
            name: "Croquete de costela",
            description: "Casquinha dourada, maionese de limao e toque defumado.",
            price: 34,
            image_url: null,
            is_available: true,
            is_active: true,
            sort_order: 1,
          },
          {
            id: 112,
            name: "Burrata da casa",
            description: null,
            price: 42,
            image_url: null,
            is_available: false,
            is_active: true,
            sort_order: 2,
          },
        ],
      },
      {
        id: 12,
        name: "Pratos principais",
        sort_order: 2,
        is_active: true,
        menu_items: [
          {
            id: 121,
            name: "Arroz cremoso de cogumelos com queijo curado",
            description:
              "Textura cremosa, cogumelos tostados e finalizacao com ervas frescas.",
            price: 59,
            image_url: null,
            is_available: true,
            is_active: true,
            sort_order: 1,
          },
          {
            id: 122,
            name: "Frango crocante com mel picante e pure rustico",
            description:
              "Molho doce-picante equilibrado e pure amanteigado com toque de alho.",
            price: 54,
            image_url: null,
            is_available: true,
            is_active: true,
            sort_order: 2,
          },
        ],
      },
      {
        id: 13,
        name: "Sobremesas sazonais de producao limitada",
        sort_order: 3,
        is_active: true,
        menu_items: [
          {
            id: 131,
            name: "Torta morna de chocolate 70%",
            description:
              "Servida com creme leve de baunilha e final crocante de cacau.",
            price: 29,
            image_url: null,
            is_available: true,
            is_active: true,
            sort_order: 1,
          },
        ],
      },
    ],
  },
  "demo-vazio": {
    ...baseRestaurant,
    slug: "demo-vazio",
    menu_status: "published",
    categories: [
      {
        id: 21,
        name: "Sem itens visiveis",
        sort_order: 1,
        is_active: true,
        menu_items: [],
      },
    ],
  },
  "demo-indisponivel": {
    ...baseRestaurant,
    slug: "demo-indisponivel",
    menu_status: "temporarily_unavailable",
    categories: [],
  },
};

export function getDevelopmentFixture(slug: string) {
  if (slug === "demo-erro") {
    throw new Error("Fixture de erro acionada para validacao local.");
  }

  return fixtures[slug] ?? null;
}

export function getDevelopmentFixtureContact(slug: string) {
  if (slug === "demo-erro") {
    return baseRestaurant.whatsapp_phone;
  }

  return fixtures[slug]?.whatsapp_phone ?? null;
}
