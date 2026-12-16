import { pageMetadata } from "@/lib/metadata";
import { HomeView } from "@/views/HomeView";

export const metadata = pageMetadata("home", "fr");

export default function Page() {
  return <HomeView lang="fr" />;
}
