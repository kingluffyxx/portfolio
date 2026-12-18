import { NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { SiteShell } from "@/components/site-shell"
import { RootDocument } from "@/components/root-document"

// Pages légales de l'app TikTok « KingHell Studio » : texte en anglais (audit TikTok),
// coque du site en français comme le blog.
export default async function KingHellStudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  setRequestLocale("fr")
  const messages = await getMessages({ locale: "fr" })
  return (
    <RootDocument lang="en">
      <NextIntlClientProvider locale="fr" messages={messages}>
        <SiteShell>{children}</SiteShell>
      </NextIntlClientProvider>
    </RootDocument>
  )
}
