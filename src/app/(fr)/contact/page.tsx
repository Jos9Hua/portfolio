import { pageMetadata } from "@/lib/metadata";
import { ContactView } from "@/views/ContactView";

export const metadata = pageMetadata("contact", "fr");

export default function Page() {
  return <ContactView lang="fr" />;
}
