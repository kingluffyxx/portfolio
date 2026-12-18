import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"

export default createMiddleware(routing)

export const config = {
  // Match all pages except: api, _next, blog, ressources and confidentialite (FR-only), kinghell-studio (EN-only, TikTok app), opengraph-image (no extension), and static files
  matcher: ["/((?!api|_next|_vercel|blog|ressources|confidentialite|kinghell-studio|opengraph-image|.*\\..*).*)"],
}
