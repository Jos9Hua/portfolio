import { pageMetadata } from "@/lib/metadata";
import { PrivacyView } from "@/views/PrivacyView";

export const metadata = pageMetadata("privacy", "fr");

export default function Page() {
  return <PrivacyView lang="fr" />;
}
