import { permanentRedirect } from "next/navigation";

// Keep the legacy singular service index from competing with /services.
export default function LegacyServiceIndexPage() {
  permanentRedirect("/services");
}
