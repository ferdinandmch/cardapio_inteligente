import type { Metadata } from "next";

import { CategoryList } from "@/components/admin-categories/category-list";
import { listCategories } from "@/services/admin-categories/list-categories";
import { createCategory } from "@/services/admin-categories/create-category";
import { deleteCategory } from "@/services/admin-categories/delete-category";
import { updateCategory } from "@/services/admin-categories/update-category";
import { requireAdminSession } from "@/services/admin-auth/require-admin-session";

export const metadata: Metadata = {
  title: "Categorias",
  description: "Gerencie as categorias que organizam o cardapio publico.",
};

export default async function AdminCategoriesPage() {
  await requireAdminSession("/admin/categories");

  async function createCategoryAction(formData: FormData) {
    "use server";

    await requireAdminSession("/admin/categories");
    return createCategory(formData);
  }

  async function updateCategoryAction(formData: FormData) {
    "use server";

    await requireAdminSession("/admin/categories");
    return updateCategory(formData);
  }

  async function deleteCategoryAction(formData: FormData) {
    "use server";

    await requireAdminSession("/admin/categories");
    return deleteCategory(formData);
  }

  const categoriesView = await listCategories();

  return (
    <CategoryList
      initialView={categoriesView}
      createCategoryAction={createCategoryAction}
      updateCategoryAction={updateCategoryAction}
      deleteCategoryAction={deleteCategoryAction}
    />
  );
}
