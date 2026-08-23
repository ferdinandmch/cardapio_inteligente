"use client";

import { Pencil, Trash2 } from "lucide-react";

import { DeleteCategoryDialog } from "@/components/admin-categories/delete-category-dialog";
import { EditCategoryDialog } from "@/components/admin-categories/edit-category-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatLinkedItemsCount } from "@/features/admin-categories/formatters";
import type {
  AdminCategoryActionState,
  AdminCategoryListItem,
} from "@/features/admin-categories/types";

type CategoryAction = (formData: FormData) => Promise<AdminCategoryActionState>;

type CategoryRowProps = {
  category: AdminCategoryListItem;
  index: number;
  updateAction: CategoryAction;
  deleteAction: CategoryAction;
  onCompleted: (state: AdminCategoryActionState) => void;
};

export function CategoryRow({
  category,
  index,
  updateAction,
  deleteAction,
  onCompleted,
}: CategoryRowProps) {
  return (
    <Card className="border-border/80 bg-background/75 p-4 shadow-sm transition hover:border-primary/25">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="outline">#{index + 1}</Badge>
            <Badge variant="secondary">{formatLinkedItemsCount(category.linkedItemsCount)}</Badge>
          </div>
          <div className="space-y-1">
            <h3 className="break-words text-lg font-semibold text-card-foreground">
              {category.name}
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              Ordem preservada desde a criacao. Alterar o nome nao muda a posicao desta categoria.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <EditCategoryDialog
            category={category}
            action={updateAction}
            onCompleted={onCompleted}
            trigger={
              <Button type="button" variant="secondary" className="w-full gap-2 sm:w-auto">
                <Pencil className="size-4" />
                Editar
              </Button>
            }
          />
          <DeleteCategoryDialog
            category={category}
            action={deleteAction}
            onCompleted={onCompleted}
            trigger={
              <Button
                type="button"
                variant="ghost"
                className="w-full gap-2 text-destructive sm:w-auto"
              >
                <Trash2 className="size-4" />
                Excluir
              </Button>
            }
          />
        </div>
      </div>
    </Card>
  );
}
