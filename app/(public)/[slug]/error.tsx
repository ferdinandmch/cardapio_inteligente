"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { MenuErrorState } from "@/components/public-menu/states/menu-error-state";
import { WhatsAppCta } from "@/components/public-menu/whatsapp-cta";
import { getPublicMenuContact } from "@/services/public-menu/get-public-menu-contact";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  const params = useParams<{ slug: string }>();
  const [phone, setPhone] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadContact() {
      if (!params?.slug) {
        return;
      }

      const nextPhone = await getPublicMenuContact(params.slug);

      if (isMounted) {
        setPhone(nextPhone);
      }
    }

    void loadContact();

    return () => {
      isMounted = false;
    };
  }, [params?.slug]);

  return (
    <>
      <main className="page-shell flex min-h-screen items-center justify-center px-4 py-8">
        <div className="w-full max-w-xl pb-28">
          <MenuErrorState onRetry={reset} />
        </div>
      </main>
      {phone ? <WhatsAppCta phone={phone} /> : null}
    </>
  );
}
