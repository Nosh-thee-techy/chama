import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

/**
 * Explicit entry for `/` so the default locale route always resolves.
 * (next-intl middleware + `[locale]` can 404 on `/` in some Next/Turbopack setups.)
 */
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}
