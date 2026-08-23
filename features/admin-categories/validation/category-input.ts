import { z } from "zod";

export function normalizeCategoryName(value: string) {
  return value.trim();
}

export function toComparableCategoryName(value: string) {
  return normalizeCategoryName(value).toLocaleLowerCase("pt-BR");
}

export const categoryInputSchema = z.object({
  name: z
    .string()
    .transform(normalizeCategoryName)
    .refine((value) => value.length > 0, "Informe o nome da categoria."),
});

export const categoryDeleteSchema = z.object({
  categoryId: z.string().min(1, "Categoria invalida."),
  confirmed: z.literal("true", {
    message: "Confirme a exclusao para continuar.",
  }),
});

export function hasCategoryNameChanged(currentName: string, nextName: string) {
  return toComparableCategoryName(currentName) !== toComparableCategoryName(nextName);
}
