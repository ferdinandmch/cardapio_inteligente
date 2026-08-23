"use client";

import type { ReactElement } from "react";
import { cloneElement, isValidElement, startTransition, useRef, useState } from "react";
import { LoaderCircle, Pencil } from "lucide-react";

import { CategoryFeedbackAlert } from "@/components/admin-categories/states/category-feedback-alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categoryInputSchema } from "@/features/admin-categories/validation";
import type {
  AdminCategoryActionState,
  AdminCategoryListItem,
} from "@/features/admin-categories/types";

type EditCategoryDialogProps = {
  category: AdminCategoryListItem;
  action: (formData: FormData) => Promise<AdminCategoryActionState>;
  onCompleted: (state: AdminCategoryActionState) => void;
  trigger: ReactElement;
};

export function EditCategoryDialog({
  category,
  action,
  onCompleted,
  trigger,
}: EditCategoryDialogProps) {
  const triggerContainerRef = useRef<HTMLSpanElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState(category.name);
  const [isPending, setIsPending] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [serverState, setServerState] = useState<AdminCategoryActionState | null>(null);
  const [lastSubmittedName, setLastSubmittedName] = useState<string | null>(null);

  function closeDialog() {
    setIsOpen(false);
    setHasSubmitted(false);
    setServerState(null);
    setLastSubmittedName(null);
    setTimeout(() => {
      triggerContainerRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    }, 0);
  }

  const validationResult = categoryInputSchema.safeParse({ name });
  const clientError = validationResult.success
    ? undefined
    : validationResult.error.flatten().fieldErrors.name?.[0];
  const serverError =
    lastSubmittedName === name ? serverState?.fieldErrors?.name?.[0] : undefined;
  const nameError = hasSubmitted ? clientError ?? serverError : undefined;

  const triggerNode = isValidElement<{ onClick?: () => void }>(trigger)
    ? cloneElement(trigger, {
        onClick: () => {
          setName(category.name);
          setIsOpen(true);
          setServerState(null);
          setHasSubmitted(false);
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
            aria-labelledby={`edit-category-title-${category.id}`}
            className="relative z-10 w-full max-w-lg border-white/70 bg-card"
          >
            <CardHeader className="gap-2">
              <CardTitle id={`edit-category-title-${category.id}`} className="text-xl">
                Editar categoria
              </CardTitle>
              <CardDescription>
                Atualize o nome sem alterar a ordem da lista. O novo nome precisa continuar unico.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 pt-0">
              <CategoryFeedbackAlert state={serverState} compact />

              <form
                className="flex flex-col gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setHasSubmitted(true);

                  if (!validationResult.success) {
                    return;
                  }

                  const formData = new FormData();
                  formData.set("categoryId", category.id);
                  formData.set("name", name);
                  setIsPending(true);
                  setLastSubmittedName(name);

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
                          operation: "edit",
                          errorType: "temporary_failure",
                          message: "Nao foi possivel atualizar a categoria agora. Tente novamente.",
                          values: {
                            name,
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
                <div>
                  <Label htmlFor={`edit-category-name-${category.id}`}>Nome da categoria</Label>
                  <Input
                    id={`edit-category-name-${category.id}`}
                    value={name}
                    maxLength={80}
                    autoFocus
                    className="mt-2"
                    aria-invalid={nameError ? true : undefined}
                    onChange={(event) => {
                      setName(event.target.value);
                    }}
                  />
                  {nameError ? (
                    <p className="mt-2 text-sm text-destructive" aria-live="polite">
                      {nameError}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-muted-foreground">
                      Nome atual: <span className="font-medium text-foreground">{category.name}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button type="button" variant="secondary" onClick={closeDialog}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={isPending} className="gap-2">
                    {isPending ? (
                      <>
                        <LoaderCircle className="size-4 animate-spin" />
                        Salvando...
                      </>
                    ) : (
                      <>
                        <Pencil className="size-4" />
                        Salvar alteracao
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </>
  );
}
