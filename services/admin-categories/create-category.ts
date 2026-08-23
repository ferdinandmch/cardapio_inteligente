import { revalidatePath } from "next/cache";

import type { AdminCategoryActionState } from "@/features/admin-categories/types";
import { categoryInputSchema } from "@/features/admin-categories/validation";
import {
  findCategoryConflict,
  getAdminRestaurantContext,
  getNextCategorySortOrder,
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
    operation: "create",
    errorType: "field_validation",
    message: "Revise o nome informado para continuar.",
    fieldErrors: parsed.error.flatten().fieldErrors,
    values: {
      name: String(formData.get("name") ?? ""),
    },
  };
}

export async function createCategory(
  formData: FormData,
): Promise<AdminCategoryActionState> {
  const validationError = toValidationErrorState(formData);

  if (validationError) {
    return validationError;
  }

  const { restaurant, supabase } = await getAdminRestaurantContext();
  const name = String(formData.get("name") ?? "").trim();

  const conflict = await findCategoryConflict(restaurant.id, name);

  if (conflict) {
    return {
      status: "error",
      operation: "create",
      errorType: "conflict",
      message: "Ja existe uma categoria com esse nome.",
      fieldErrors: {
        name: ["Ja existe uma categoria com esse nome."],
      },
      values: {
        name,
      },
    };
  }

  const sortOrder = await getNextCategorySortOrder(restaurant.id);
  const { error } = await supabase.from("categories").insert({
    restaurant_id: restaurant.id,
    name,
    sort_order: sortOrder,
    is_active: true,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        status: "error",
        operation: "create",
        errorType: "conflict",
        message: "Ja existe uma categoria com esse nome.",
        fieldErrors: {
          name: ["Ja existe uma categoria com esse nome."],
        },
        values: {
          name,
        },
      };
    }

    return {
      status: "error",
      operation: "create",
      errorType: "temporary_failure",
      message: "Nao foi possivel criar a categoria agora. Tente novamente.",
      values: {
        name,
      },
    };
  }

  revalidatePath("/admin/categories");
  revalidatePath(`/${restaurant.slug}`);

  return {
    status: "success",
    operation: "create",
    message: "Categoria criada com sucesso.",
    values: {
      name: "",
    },
  };
}
