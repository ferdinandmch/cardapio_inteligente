import { AlertCircle, WifiOff } from "lucide-react";

import type { AdminAuthErrorType } from "@/features/admin-auth/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type LoginErrorMessageProps = {
  errorType: AdminAuthErrorType;
  message: string;
};

export function LoginErrorMessage({
  errorType,
  message,
}: LoginErrorMessageProps) {
  const Icon = errorType === "temporary_failure" ? WifiOff : AlertCircle;

  return (
    <Alert
      aria-live="polite"
      className={
        errorType === "temporary_failure"
          ? "border-amber-400/40 bg-amber-50/80"
          : "border-destructive/20 bg-destructive/5"
      }
    >
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/90">
          <Icon className="size-4" />
        </div>
        <div className="min-w-0">
          <AlertTitle>
            {errorType === "temporary_failure"
              ? "Falha temporaria"
              : "Nao foi possivel entrar"}
          </AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </div>
      </div>
    </Alert>
  );
}

