import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|llms\\.txt|llms-full\\.txt|en\\.md|zh\\.md|robots\\.txt|sitemap\\.xml|.*\\..*).*)",
  ],
};
