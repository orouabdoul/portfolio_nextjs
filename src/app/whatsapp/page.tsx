import type { Metadata } from "next";
import { Suspense } from "react";
import WhatsAppRedirect from "./WhatsAppRedirect";

export const metadata: Metadata = {
  title: "WhatsApp",
  robots: { index: false, follow: false },
};

export default function WhatsAppPage() {
  return (
    <Suspense fallback={null}>
      <WhatsAppRedirect />
    </Suspense>
  );
}
