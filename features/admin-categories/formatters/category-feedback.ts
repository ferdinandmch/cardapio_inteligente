import type {
  AdminCategoryActionState,
  AdminCategoryFeedback,
  AdminCategoryListItem,
} from "@/features/admin-categories/types";

export function formatLinkedItemsCount(count: number) {
  if (count === 1) {
    return "1 item vinculado";
  }

  return `${count} itens vinculados`;
}

export function toCategoryFeedback(
  state: AdminCategoryActionState,
): AdminCategoryFeedback | null {
  if (state.status === "idle" || !state.message) {
    return null;
  }

  if (state.status === "success") {
    const title =
      state.operation === "create"
        ? "Categoria criada"
        : state.operation === "edit"
          ? "Categoria atualizada"
          : "Categoria excluida";

    return {
      tone: "success",
      title,
      message: state.message,
    };
  }

  if (state.status === "no_change") {
    return {
      tone: "info",
      title: "Nenhuma alteracao aplicada",
      message: state.message,
    };
  }

  const title =
    state.errorType === "conflict"
      ? "Nome duplicado"
      : state.errorType === "field_validation"
        ? "Revise os campos"
        : "Nao foi possivel concluir a acao";

  return {
    tone: "error",
    title,
    message: state.message,
  };
}

export function formatCategoryPreview(category: AdminCategoryListItem) {
  return {
    title: category.name,
    description: formatLinkedItemsCount(category.linkedItemsCount),
  };
}
