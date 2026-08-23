"use client";

import type { ReactNode } from "react";
import { useMemo, useState, useTransition } from "react";
import { ListOrdered, Tags } from "lucide-react";
import { useRouter } from "next/navigation";

import { CreateCategoryForm } from "@/components/admin-categories/create-category-form";
import { CategoryRow } from "@/components/admin-categories/category-row";
import { CategoriesEmptyState } from "@/components/admin-categories/states/categories-empty-state";
import { CategoryFeedbackAlert } from "@/components/admin-categories/states/category-feedback-alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ADMIN_CATEGORY_ACTION_INITIAL_STATE,
  type AdminCategoriesViewModel,
  type AdminCategoryActionState,
} from "@/features/admin-categories/types";

type CategoryAction = (formData: FormData) => Promise<AdminCategoryActionState>;

type CategoryListProps = {
  initialView: AdminCategoriesViewModel;
  createCategoryAction: CategoryAction;
  updateCategoryAction: CategoryAction;
  deleteCategoryAction: CategoryAction;
};

export function CategoryList({
  initialView,
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
}: CategoryListProps) {
  const router = useRouter();
  const [feedbackState, setFeedbackState] = useState<AdminCategoryActionState>(
    ADMIN_CATEGORY_ACTION_INITIAL_STATE,
  );
  const [isRefreshing, startRefreshTransition] = useTransition();

  const summary = useMemo(() => {
    const totalLinkedItems = initialView.categories.reduce(
      (total, category) => total + category.linkedItemsCount,
      0,
    );

    return {
      totalCategories: initialView.categories.length,
      totalLinkedItems,
    };
  }, [initialView.categories]);

  function handleActionComplete(state: AdminCategoryActionState) {
    setFeedbackState(state);

    if (state.status !== "success") {
      return;
    }

    startRefreshTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <CardHeader className="gap-4 p-0">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <Badge variant="secondary" className="w-fit">
              Area administrativa
            </Badge>
            <div className="space-y-2">
              <CardTitle>Gerenciar categorias</CardTitle>
              <CardDescription>
                Organize a navegacao do cardapio publico criando, renomeando e removendo categorias
                com poucos cliques.
              </CardDescription>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:w-fit">
            <SummaryCard
              icon={<Tags className="size-4" />}
              label="Categorias"
              value={summary.totalCategories}
            />
            <SummaryCard
              icon={<ListOrdered className="size-4" />}
              label="Itens ligados"
              value={summary.totalLinkedItems}
            />
          </div>
        </div>
      </CardHeader>

      <CreateCategoryForm action={createCategoryAction} onCompleted={handleActionComplete} />

      <CategoryFeedbackAlert state={feedbackState} isRefreshing={isRefreshing} />

      <Card className="border-white/60 bg-card/90">
        <CardContent className="flex flex-col gap-5 p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-card-foreground">Lista atual</h2>
              <p className="text-sm leading-6 text-muted-foreground">
                As categorias aparecem na ordem em que foram adicionadas ao restaurante.
              </p>
            </div>
            <Badge variant="outline" className="w-fit">
              {initialView.categories.length}{" "}
              {initialView.categories.length === 1 ? "categoria" : "categorias"}
            </Badge>
          </div>

          <Separator />

          {initialView.state === "empty" ? (
            <CategoriesEmptyState />
          ) : (
            <div className="flex flex-col gap-3">
              {initialView.categories.map((category, index) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  index={index}
                  updateAction={updateCategoryAction}
                  deleteAction={deleteCategoryAction}
                  onCompleted={handleActionComplete}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-[1.4rem] border border-border/80 bg-background/80 px-4 py-3 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-muted-foreground">
        <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
          {icon}
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">{label}</span>
      </div>
      <p className="text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
