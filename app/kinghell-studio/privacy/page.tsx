import Link from "next/link"
import type { Metadata } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev"

export const metadata: Metadata = {
  title: "KingHell Studio, Privacy Policy · Xavier Adda",
  description:
    "What TikTok data KingHell Studio receives, what it is used for, where it is kept and how to delete it.",
  alternates: { canonical: `${siteUrl}/kinghell-studio/privacy` },
}

export default function KingHellStudioPrivacyPage() {
  return (
    <article className="container py-12 md:py-20 max-w-3xl">
      <header className="mb-10">
        <p className="text-xs tracking-[0.25em] uppercase font-semibold text-primary mb-4">
          ● Last updated December 18, 2026
        </p>
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight mb-6">
          KingHell Studio, Privacy Policy
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          KingHell Studio is the private tool Xavier Adda uses to publish his
          own videos to his own TikTok account. This page explains what data it
          receives from TikTok and what happens to it.
        </p>
      </header>

      <div className="grid gap-10 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Who is responsible</h2>
          <p>
            Xavier Adda, freelance web developer in France. He alone decides
            what is done with this data, and nobody else has access to it.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">What the app receives</h2>
          <p>
            When the TikTok account is connected, TikTok sends the account&apos;s
            basic profile (open ID, display name and avatar) and the access
            tokens that let the app act on the owner&apos;s behalf. The app also
            keeps the videos, captions and covers the owner uploads, the
            publishing status TikTok returns, and the list of the account&apos;s
            own videos with their public statistics. It never receives the
            TikTok password, private messages or data about other users.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">What it is used for</h2>
          <p>
            Only to publish and schedule the owner&apos;s videos, confirm that
            they were published, and show how they perform. The data is not
            sold, not shared with anyone and not used for advertising.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Where it is kept</h2>
          <p>
            On a private server run by Xavier Adda, reachable only by him behind
            an access control. Access tokens are stored encrypted. The data is
            kept while the TikTok account stays connected.
          </p>
        </section>

        <section id="deletion">
          <h2 className="font-bold text-2xl text-foreground mb-3">Deleting the data</h2>
          <p>
            Disconnecting the TikTok account, from KingHell Studio or from the
            TikTok account settings, stops all access. A deletion of the stored
            data can be requested through the{" "}
            <Link href="/#contact" className="text-primary hover:underline">
              contact form
            </Link>{" "}
            of xavieradda.dev and is carried out within 30 days. Under the GDPR,
            you can also ask for a copy of your data or for its correction the
            same way.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Terms</h2>
          <p>
            The use of the app is described in the{" "}
            <Link href="/kinghell-studio/terms" className="text-primary hover:underline">
              KingHell Studio Terms of Service
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  )
}
