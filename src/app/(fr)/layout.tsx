import type { ReactNode } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { layoutMetadata } from "@/lib/metadata";

export const metadata = layoutMetadata("fr");

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="fr">{children}</SiteLayout>;
}
