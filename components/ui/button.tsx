import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SharedProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "sm";
};

type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

function getButtonClasses(
  variant: SharedProps["variant"],
  size: SharedProps["size"],
) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-60",
    size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-6 text-sm",
    variant === "secondary" &&
      "border border-border bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
    variant === "ghost" &&
      "text-foreground hover:bg-foreground/5",
    (!variant || variant === "primary") &&
      "bg-primary text-primary-foreground shadow-[0_18px_35px_rgba(143,45,32,0.22)] hover:bg-primary/90",
  );
}

export function Button({
  className,
  variant = "primary",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(getButtonClasses(variant, size), className)}
      {...props}
    />
  );
}

export function LinkButton({
  className,
  variant = "primary",
  size = "default",
  ...props
}: LinkButtonProps) {
  return (
    <a className={cn(getButtonClasses(variant, size), className)} {...props} />
  );
}
