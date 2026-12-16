import { pageMetadata } from "@/lib/metadata";
import { AboutView } from "@/views/AboutView";

export const metadata = pageMetadata("about", "fr");

export default function Page() {
  return <AboutView lang="fr" />;
}
