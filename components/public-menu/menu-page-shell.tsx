import { CategorySection } from "@/components/public-menu/category-section";
import { RestaurantHeader } from "@/components/public-menu/restaurant-header";
import { WhatsAppCta } from "@/components/public-menu/whatsapp-cta";
import type {
  PublicMenuCategory,
  PublicMenuRestaurant,
} from "@/features/public-menu/types/public-menu";

type MenuPageShellProps = {
  restaurant: PublicMenuRestaurant;
  categories: PublicMenuCategory[];
};

export function MenuPageShell({ restaurant, categories }: MenuPageShellProps) {
  return (
    <div className="page-shell min-h-screen px-4 py-6 sm:px-6">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 pb-32">
        <RestaurantHeader restaurant={restaurant} />
        <div className="flex flex-col gap-8">
          {categories.map((category) => (
            <CategorySection key={category.id} category={category} />
          ))}
        </div>
      </main>
      <WhatsAppCta phone={restaurant.whatsappPhone} />
    </div>
  );
}
