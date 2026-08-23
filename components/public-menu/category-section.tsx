import { MenuItemCard } from "@/components/public-menu/menu-item-card";
import { Separator } from "@/components/ui/separator";
import type { PublicMenuCategory } from "@/features/public-menu/types/public-menu";

type CategorySectionProps = {
  category: PublicMenuCategory;
};

export function CategorySection({ category }: CategorySectionProps) {
  return (
    <section className="flex flex-col gap-5" aria-labelledby={`category-${category.id}`}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Categoria
          </p>
          <h2
            id={`category-${category.id}`}
            className="text-balance text-4xl font-semibold leading-none text-foreground"
          >
            {category.name}
          </h2>
        </div>
        <Separator />
      </div>
      <div className="grid gap-4">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
