import { pageMetadata } from "@/lib/metadata";
import { PrivacyView } from "@/views/PrivacyView";

export const metadata = pageMetadata("privacy", "en");

export default function Page() {
  return <PrivacyView lang="en" />;
}
