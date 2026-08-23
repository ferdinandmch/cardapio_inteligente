"use client";

import { startTransition, useState } from "react";
import { LoaderCircle, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AdminCategoryActionState } from "@/features/admin-categories/types";
import { categoryInputSchema } from "@/features/admin-categories/validation";

type CreateCategoryFormProps = {
  action: (formData: FormData) => Promise<AdminCategoryActionState>;
  onCompleted: (state: AdminCategoryActionState) => void;
};

export function CreateCategoryForm({ action, onCompleted }: CreateCategoryFormProps) {
  const [name, setName] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [serverState, setServerState] = useState<AdminCategoryActionState | null>(null);
  const [lastSubmittedName, setLastSubmittedName] = useState<string | null>(null);

  const validationResult = categoryInputSchema.safeParse({ name });
  const clientError = validationResult.success
    ? undefined
    : validationResult.error.flatten().fieldErrors.name?.[0];
  const serverError =
    lastSubmittedName === name ? serverState?.fieldErrors?.name?.[0] : undefined;
  const nameError = hasSubmitted ? clientError ?? serverError : undefined;
  const canSubmit = validationResult.success && !isPending;

  return (
    <Card className="border-white/60 bg-card/90">
      <CardHeader className="gap-2">
        <CardTitle className="text-xl">Criar categoria</CardTitle>
        <CardDescription>
          Adicione uma nova secao ao cardapio. O nome precisa ser claro e unico dentro do
          restaurante.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <form
          className="flex flex-col gap-4 md:flex-row md:items-end"
          onSubmit={(event) => {
            event.preventDefault();
            setHasSubmitted(true);

            if (!validationResult.success) {
              return;
            }

            const formData = new FormData();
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
                    setName("");
                    setHasSubmitted(false);
                    setLastSubmittedName(null);
                  }
                })
                .catch(() => {
                  const nextState: AdminCategoryActionState = {
                    status: "error",
                    operation: "create",
                    errorType: "temporary_failure",
                    message: "Nao foi possivel criar a categoria agora. Tente novamente.",
                    values: {
                      name,
                    },
                  };

                  setServerState(nextState);
                  setIsPending(false);
                  onCompleted(nextState);
                });
            });
          }}
        >
          <div className="flex-1">
            <Label htmlFor="create-category-name">Nome da categoria</Label>
            <Input
              id="create-category-name"
              value={name}
              placeholder="Ex.: Pratos principais"
              autoComplete="off"
              maxLength={80}
              aria-invalid={nameError ? true : undefined}
              onChange={(event) => {
                setName(event.target.value);
              }}
              className="mt-2"
            />
            {nameError ? (
              <p className="mt-2 text-sm text-destructive" aria-live="polite">
                {nameError}
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                Evite nomes duplicados ou muito genericos para facilitar a leitura do cardapio.
              </p>
            )}
          </div>

          <Button type="submit" disabled={!canSubmit} className="w-full gap-2 md:w-auto">
            {isPending ? (
              <>
                <LoaderCircle className="size-4 animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <Plus className="size-4" />
                Criar categoria
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
