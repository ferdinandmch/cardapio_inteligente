import { revalidatePath } from "next/cache";

import type { AdminCategoryActionState } from "@/features/admin-categories/types";
import { categoryDeleteSchema } from "@/features/admin-categories/validation";
import {
  getAdminRestaurantContext,
  getCategoryForRestaurant,
} from "@/services/admin-categories/shared";

function toValidationErrorState(
  formData: FormData,
): AdminCategoryActionState | null {
  const parsed = categoryDeleteSchema.safeParse({
    categoryId: formData.get("categoryId"),
    confirmed: formData.get("confirmed"),
  });

  if (parsed.success) {
    return null;
  }

  return {
    status: "error",
    operation: "delete",
    errorType: "field_validation",
    message: "Confirme a exclusao para continuar.",
    fieldErrors: {
      confirmation: parsed.error.flatten().fieldErrors.confirmed,
    },
    values: {
      name: "",
    },
    categoryId: String(formData.get("categoryId") ?? ""),
  };
}

export async function deleteCategory(
  formData: FormData,
): Promise<AdminCategoryActionState> {
  const validationError = toValidationErrorState(formData);

  if (validationError) {
    return validationError;
  }

  const categoryId = String(formData.get("categoryId") ?? "");
  const { restaurant, supabase } = await getAdminRestaurantContext();
  const category = await getCategoryForRestaurant(restaurant.id, categoryId);

  if (!category) {
    return {
      status: "error",
      operation: "delete",
      errorType: "temporary_failure",
      message: "A categoria nao foi encontrada para exclusao.",
      values: {
        name: "",
      },
      categoryId,
    };
  }

  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId)
    .eq("restaurant_id", restaurant.id);

  if (error) {
    return {
      status: "error",
      operation: "delete",
      errorType: "temporary_failure",
      message: "Nao foi possivel excluir a categoria agora. Tente novamente.",
      values: {
        name: "",
      },
      categoryId,
    };
  }

  revalidatePath("/admin/categories");
  revalidatePath(`/${restaurant.slug}`);

  return {
    status: "success",
    operation: "delete",
    message: "Categoria excluida com sucesso.",
    values: {
      name: "",
    },
    categoryId,
  };
}
