"use client";

import { useActionState, useState, startTransition } from "react";
import { LoaderCircle } from "lucide-react";

import { LoginErrorMessage } from "@/components/admin-auth/states/login-error-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ADMIN_LOGIN_ACTION_INITIAL_STATE,
  type AdminLoginActionState,
} from "@/features/admin-auth/types";
import { adminLoginSchema } from "@/features/admin-auth/validation";
import { cn } from "@/lib/utils";

type LoginFormProps = {
  action: (
    state: AdminLoginActionState,
    payload: FormData,
  ) => Promise<AdminLoginActionState>;
};

export function LoginForm({ action }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    ADMIN_LOGIN_ACTION_INITIAL_STATE,
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [lastSubmittedValues, setLastSubmittedValues] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const validationResult = adminLoginSchema.safeParse({
    email,
    password,
  });

  const clientFieldErrors = validationResult.success
    ? {}
    : {
        email: validationResult.error.flatten().fieldErrors.email?.[0],
        password: validationResult.error.flatten().fieldErrors.password?.[0],
      };

  const serverEmailError =
    lastSubmittedValues?.email === email ? state.fieldErrors?.email?.[0] : undefined;
  const serverPasswordError =
    lastSubmittedValues?.password === password
      ? state.fieldErrors?.password?.[0]
      : undefined;

  const emailError = hasSubmitted ? clientFieldErrors.email ?? serverEmailError : undefined;
  const passwordError =
    hasSubmitted ? clientFieldErrors.password ?? serverPasswordError : undefined;
  const canSubmit = validationResult.success && !isPending;

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setHasSubmitted(true);

        if (!validationResult.success) {
          return;
        }

        const formData = new FormData();
        formData.set("email", email);
        formData.set("password", password);
        setLastSubmittedValues({ email, password });

        startTransition(() => {
          void formAction(formData);
        });
      }}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="dono@restaurante.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
          aria-invalid={emailError ? true : undefined}
        />
        {emailError ? (
          <p className="text-sm text-destructive" aria-live="polite">
            {emailError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Senha</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="Digite sua senha"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
          }}
          aria-invalid={passwordError ? true : undefined}
        />
        {passwordError ? (
          <p className="text-sm text-destructive" aria-live="polite">
            {passwordError}
          </p>
        ) : null}
      </div>

      {state.status === "error" && state.errorType ? (
        <LoginErrorMessage
          errorType={state.errorType}
          message={state.message ?? "Nao foi possivel entrar."}
        />
      ) : null}

      <Button type="submit" disabled={!canSubmit} className="w-full gap-2">
        {isPending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Entrando...
          </>
        ) : (
          "Entrar no painel"
        )}
      </Button>

      <p className={cn("text-center text-sm leading-6 text-muted-foreground")}>
        Use apenas as credenciais do administrador do restaurante.
      </p>
    </form>
  );
}
