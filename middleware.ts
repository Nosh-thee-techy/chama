import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

// Root `/` must be listed; the catch-all omits bare `/` on some Next versions.
export const config = {
  matcher: ["/", "/(sw|en)/:path*", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
