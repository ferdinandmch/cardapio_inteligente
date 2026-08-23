import { CheckCircle2, Info, TriangleAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toCategoryFeedback } from "@/features/admin-categories/formatters";
import type { AdminCategoryActionState } from "@/features/admin-categories/types";
import { cn } from "@/lib/utils";

type CategoryFeedbackAlertProps = {
  state: AdminCategoryActionState | null;
  isRefreshing?: boolean;
  compact?: boolean;
};

export function CategoryFeedbackAlert({
  state,
  isRefreshing = false,
  compact = false,
}: CategoryFeedbackAlertProps) {
  if (!state) {
    return null;
  }

  const feedback = toCategoryFeedback(state);

  if (!feedback) {
    return null;
  }

  const icon =
    feedback.tone === "success" ? (
      <CheckCircle2 className="size-4" />
    ) : feedback.tone === "info" ? (
      <Info className="size-4" />
    ) : (
      <TriangleAlert className="size-4" />
    );

  return (
    <Alert
      className={cn(
        feedback.tone === "success" && "border-primary/20 bg-primary/10",
        feedback.tone === "info" && "border-accent/30 bg-accent/10",
        feedback.tone === "error" && "border-destructive/20 bg-destructive/10",
        compact && "p-3",
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "mt-0.5 flex size-9 items-center justify-center rounded-2xl",
            feedback.tone === "success" && "bg-primary/15 text-primary",
            feedback.tone === "info" && "bg-accent/20 text-accent-foreground",
            feedback.tone === "error" && "bg-destructive/15 text-destructive",
          )}
        >
          {icon}
        </div>
        <div>
          <AlertTitle>{feedback.title}</AlertTitle>
          <AlertDescription>
            {feedback.message}
            {isRefreshing ? " Atualizando a lista..." : ""}
          </AlertDescription>
        </div>
      </div>
    </Alert>
  );
}
