import { MessageCircleMore } from "lucide-react";

import { LinkButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type WhatsAppCtaProps = {
  phone: string;
  className?: string;
};

function toWhatsAppHref(phone: string) {
  const sanitized = phone.replace(/\D/g, "");
  return `https://wa.me/${sanitized}`;
}

export function WhatsAppCta({ phone, className }: WhatsAppCtaProps) {
  return (
    <LinkButton
      href={toWhatsAppHref(phone)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "fixed inset-x-4 bottom-4 z-30 h-14 gap-2 rounded-full px-5 text-sm shadow-[0_22px_45px_rgba(34,20,14,0.25)] md:inset-x-auto md:right-6 md:left-auto",
        className,
      )}
    >
      <MessageCircleMore className="size-5" />
      Falar no WhatsApp
    </LinkButton>
  );
}
