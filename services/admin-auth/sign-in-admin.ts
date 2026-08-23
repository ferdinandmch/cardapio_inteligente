import type { AdminLoginActionState } from "@/features/admin-auth/types";
import { adminLoginSchema } from "@/features/admin-auth/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseEnvironment } from "@/lib/supabase/shared";

function toFieldValidationState(
  values: AdminLoginActionState["values"],
  formData: FormData,
) {
  const parsed = adminLoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (parsed.success) {
    return null;
  }

  const flattened = parsed.error.flatten().fieldErrors;

  return {
    status: "error" as const,
    errorType: "field_validation" as const,
    message: "Revise os campos destacados para continuar.",
    fieldErrors: {
      email: flattened.email,
      password: flattened.password,
    },
    values,
  };
}

export async function signInAdmin(
  formData: FormData,
): Promise<AdminLoginActionState> {
  const values = {
    email: String(formData.get("email") ?? "").trim(),
  };

  const validationError = toFieldValidationState(values, formData);

  if (validationError) {
    return validationError;
  }

  const environment = getSupabaseEnvironment();

  if (!environment.isConfigured) {
    return {
      status: "error",
      errorType: "temporary_failure",
      message:
        "O login administrativo nao esta disponivel neste ambiente no momento.",
      values,
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: String(formData.get("password") ?? ""),
    });

    if (error) {
      const isCredentialError =
        error.code === "invalid_credentials" ||
        error.code === "email_not_confirmed" ||
        error.status === 400;

      return {
        status: "error",
        errorType: isCredentialError
          ? "authentication_error"
          : "temporary_failure",
        message: isCredentialError
          ? "Email ou senha incorretos. Tente novamente."
          : "Nao foi possivel concluir o login agora. Tente novamente em instantes.",
        values,
      };
    }

    return {
      status: "success",
      values,
    };
  } catch {
    return {
      status: "error",
      errorType: "temporary_failure",
      message:
        "Nao foi possivel concluir o login agora. Tente novamente em instantes.",
      values,
    };
  }
}

