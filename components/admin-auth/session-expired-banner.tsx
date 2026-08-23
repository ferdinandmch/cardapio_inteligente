import { ShieldAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function SessionExpiredBanner() {
  return (
    <Alert aria-live="polite" className="border-primary/20 bg-primary/5">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background/90">
          <ShieldAlert className="size-4" />
        </div>
        <div className="min-w-0">
          <AlertTitle>Sessao expirada</AlertTitle>
          <AlertDescription>
            Entre novamente para continuar no painel administrativo com seguranca.
          </AlertDescription>
        </div>
      </div>
    </Alert>
  );
}

