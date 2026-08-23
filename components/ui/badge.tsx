import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "secondary" | "outline";
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em]",
        variant === "default" &&
          "border-primary/20 bg-primary/10 text-primary",
        variant === "secondary" &&
          "border-accent/30 bg-accent/10 text-accent-foreground",
        variant === "outline" && "border-border bg-background/80 text-foreground",
        className,
      )}
      {...props}
    />
  );
}
