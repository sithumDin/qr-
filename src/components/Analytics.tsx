"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

// Never tracked: customers' QR landing pages, the signed-in area, and /verify-email (its URL carries a token).
const PRIVATE = ["/p/", "/dashboard", "/verify-email"];

export function Analytics({ id }: { id: string }) {
  const path = usePathname();
  const off = PRIVATE.some((p) => path.startsWith(p));

  // gtag stays loaded across client-side navigation, so switch it off explicitly on private pages.
  useEffect(() => {
    (window as unknown as Record<string, boolean>)[`ga-disable-${id}`] = off;
  }, [id, off]);

  if (off) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
