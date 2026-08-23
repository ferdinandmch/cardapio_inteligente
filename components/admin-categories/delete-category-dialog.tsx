"use client";

import type { ReactElement } from "react";
import { cloneElement, isValidElement, startTransition, useRef, useState } from "react";
import { LoaderCircle, Trash2, TriangleAlert } from "lucide-react";

import { CategoryFeedbackAlert } from "@/components/admin-categories/states/category-feedback-alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatLinkedItemsCount } from "@/features/admin-categories/formatters";
import type {
  AdminCategoryActionState,
  AdminCategoryListItem,
} from "@/features/admin-categories/types";

type DeleteCategoryDialogProps = {
  category: AdminCategoryListItem;
  action: (formData: FormData) => Promise<AdminCategoryActionState>;
  onCompleted: (state: AdminCategoryActionState) => void;
  trigger: ReactElement;
};

export function DeleteCategoryDialog({
  category,
  action,
  onCompleted,
  trigger,
}: DeleteCategoryDialogProps) {
  const triggerContainerRef = useRef<HTMLSpanElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [serverState, setServerState] = useState<AdminCategoryActionState | null>(null);

  function closeDialog() {
    setIsOpen(false);
    setServerState(null);
    setTimeout(() => {
      triggerContainerRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    }, 0);
  }

  const triggerNode = isValidElement<{ onClick?: () => void }>(trigger)
    ? cloneElement(trigger, {
        onClick: () => {
          setIsOpen(true);
          setServerState(null);
        },
      })
    : null;

  return (
    <>
      <span ref={triggerContainerRef} className="contents">
        {triggerNode}
      </span>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/35 px-4 py-4 sm:items-center">
          <div className="absolute inset-0" onClick={closeDialog} aria-hidden="true" />
          <Card
            role="dialog"
            aria-modal="true"
            aria-labelledby={`delete-category-title-${category.id}`}
            className="relative z-10 w-full max-w-lg border-white/70 bg-card"
          >
            <CardHeader className="gap-2">
              <CardTitle id={`delete-category-title-${category.id}`} className="text-xl">
                Confirmar exclusao
              </CardTitle>
              <CardDescription>
                Revise o impacto antes de remover a categoria do cardapio.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 pt-0">
              <div className="rounded-[1.4rem] border border-destructive/20 bg-destructive/10 p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-10 items-center justify-center rounded-2xl bg-destructive/15 text-destructive">
                    <TriangleAlert className="size-4" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground">{category.name}</p>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Esta acao remove a categoria e tambem apaga {formatLinkedItemsCount(category.linkedItemsCount)}.
                    </p>
                  </div>
                </div>
              </div>

              <CategoryFeedbackAlert state={serverState} compact />

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Button type="button" variant="secondary" onClick={closeDialog}>
                  Cancelar
                </Button>
                <Button
                  type="button"
                  disabled={isPending}
                  className="gap-2 bg-destructive text-primary-foreground shadow-none hover:bg-destructive/90"
                  onClick={() => {
                    const formData = new FormData();
                    formData.set("categoryId", category.id);
                    formData.set("confirmed", "true");
                    setIsPending(true);

                    startTransition(() => {
                      void action(formData)
                        .then((nextState) => {
                          setServerState(nextState);
                          setIsPending(false);
                          onCompleted(nextState);

                          if (nextState.status === "success") {
                            closeDialog();
                          }
                        })
                        .catch(() => {
                          const nextState: AdminCategoryActionState = {
                            status: "error",
                            operation: "delete",
                            errorType: "temporary_failure",
                            message: "Nao foi possivel excluir a categoria agora. Tente novamente.",
                            values: {
                              name: "",
                            },
                            categoryId: category.id,
                          };

                          setServerState(nextState);
                          setIsPending(false);
                          onCompleted(nextState);
                        });
                    });
                  }}
                >
                  {isPending ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin" />
                      Excluindo...
                    </>
                  ) : (
                    <>
                      <Trash2 className="size-4" />
                      Confirmar exclusao
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </>
  );
}
