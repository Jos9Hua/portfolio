import { pageMetadata } from "@/lib/metadata";
import { AboutView } from "@/views/AboutView";

export const metadata = pageMetadata("about", "en");

export default function Page() {
  return <AboutView lang="en" />;
}
