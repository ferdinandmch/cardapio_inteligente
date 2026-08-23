import { revalidatePath } from "next/cache";

import type { AdminCategoryActionState } from "@/features/admin-categories/types";
import {
  categoryInputSchema,
  hasCategoryNameChanged,
} from "@/features/admin-categories/validation";
import {
  findCategoryConflict,
  getAdminRestaurantContext,
  getCategoryForRestaurant,
} from "@/services/admin-categories/shared";

function toValidationErrorState(
  formData: FormData,
): AdminCategoryActionState | null {
  const parsed = categoryInputSchema.safeParse({
    name: formData.get("name"),
  });

  if (parsed.success) {
    return null;
  }

  return {
    status: "error",
    operation: "edit",
    errorType: "field_validation",
    message: "Revise o nome informado para continuar.",
    fieldErrors: parsed.error.flatten().fieldErrors,
    values: {
      name: String(formData.get("name") ?? ""),
    },
    categoryId: String(formData.get("categoryId") ?? ""),
  };
}

export async function updateCategory(
  formData: FormData,
): Promise<AdminCategoryActionState> {
  const validationError = toValidationErrorState(formData);

  if (validationError) {
    return validationError;
  }

  const categoryId = String(formData.get("categoryId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const { restaurant, supabase } = await getAdminRestaurantContext();

  const currentCategory = await getCategoryForRestaurant(restaurant.id, categoryId);

  if (!currentCategory) {
    return {
      status: "error",
      operation: "edit",
      errorType: "temporary_failure",
      message: "A categoria nao foi encontrada para edicao.",
      values: {
        name,
      },
      categoryId,
    };
  }

  if (!hasCategoryNameChanged(currentCategory.name, name)) {
    return {
      status: "no_change",
      operation: "edit",
      message: "Nenhuma alteracao foi feita no nome da categoria.",
      values: {
        name,
      },
      categoryId,
    };
  }

  const conflict = await findCategoryConflict(restaurant.id, name, categoryId);

  if (conflict) {
    return {
      status: "error",
      operation: "edit",
      errorType: "conflict",
      message: "Ja existe uma categoria com esse nome.",
      fieldErrors: {
        name: ["Ja existe uma categoria com esse nome."],
      },
      values: {
        name,
      },
      categoryId,
    };
  }

  const { error } = await supabase
    .from("categories")
    .update({
      name,
      updated_at: new Date().toISOString(),
    })
    .eq("id", categoryId)
    .eq("restaurant_id", restaurant.id);

  if (error) {
    if (error.code === "23505") {
      return {
        status: "error",
        operation: "edit",
        errorType: "conflict",
        message: "Ja existe uma categoria com esse nome.",
        fieldErrors: {
          name: ["Ja existe uma categoria com esse nome."],
        },
        values: {
          name,
        },
        categoryId,
      };
    }

    return {
      status: "error",
      operation: "edit",
      errorType: "temporary_failure",
      message: "Nao foi possivel atualizar a categoria agora. Tente novamente.",
      values: {
        name,
      },
      categoryId,
    };
  }

  revalidatePath("/admin/categories");
  revalidatePath(`/${restaurant.slug}`);

  return {
    status: "success",
    operation: "edit",
    message: "Categoria atualizada com sucesso.",
    values: {
      name,
    },
    categoryId,
  };
}
