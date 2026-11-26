import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"

export default createMiddleware(routing)

export const config = {
  // Match all pages except: api, _next, blog and ressources (FR-only), opengraph-image (no extension), and static files
  matcher: ["/((?!api|_next|_vercel|blog|ressources|opengraph-image|.*\\..*).*)"],
}
