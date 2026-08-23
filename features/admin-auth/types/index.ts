import type { User } from "@supabase/supabase-js";

export type AdminAuthErrorType =
  | "field_validation"
  | "authentication_error"
  | "temporary_failure";

export type AdminLoginReason = "session-expired" | "unauthenticated" | null;

export type AdminLoginValues = {
  email: string;
};

export type AdminLoginActionState = {
  status: "idle" | "success" | "error";
  errorType?: AdminAuthErrorType;
  message?: string;
  fieldErrors?: {
    email?: string[];
    password?: string[];
  };
  values: AdminLoginValues;
};

export type AdminSessionState = "authenticated" | "unauthenticated" | "expired";

export type AdminSessionResult = {
  state: AdminSessionState;
  user: User | null;
};

export const ADMIN_LOGIN_ACTION_INITIAL_STATE: AdminLoginActionState = {
  status: "idle",
  values: {
    email: "",
  },
};

