import Link from "next/link"
import type { Metadata } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://xavieradda.dev"

export const metadata: Metadata = {
  title: "KingHell Studio, Terms of Service · Xavier Adda",
  description:
    "Terms of Service of KingHell Studio, the private tool Xavier Adda uses to publish his own videos to his own TikTok account.",
  alternates: { canonical: `${siteUrl}/kinghell-studio/terms` },
}

export default function KingHellStudioTermsPage() {
  return (
    <article className="container py-12 md:py-20 max-w-3xl">
      <header className="mb-10">
        <p className="text-xs tracking-[0.25em] uppercase font-semibold text-primary mb-4">
          ● Last updated December 18, 2026
        </p>
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight mb-6">
          KingHell Studio, Terms of Service
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          KingHell Studio is a private publishing tool. Xavier Adda, a freelance
          web developer based in France, uses it to upload and schedule his own
          videos to his own TikTok account. It is not offered to the public:
          only its owner can sign in.
        </p>
      </header>

      <div className="grid gap-10 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">What the app does</h2>
          <p>
            When a TikTok account is connected, KingHell Studio can read the
            account&apos;s basic profile, upload a video chosen by the account
            owner, publish it with the caption, privacy setting and cover the
            owner selected, check the publishing status, and list the
            account&apos;s own videos. It never posts anything that the owner
            did not create and schedule himself.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Your content</h2>
          <p>
            The account owner keeps every right to the videos and captions he
            publishes, and remains responsible for complying with TikTok&apos;s
            Terms of Service and Community Guidelines.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Disconnecting</h2>
          <p>
            The TikTok account can be disconnected at any time, from KingHell
            Studio or from the TikTok account settings. Once disconnected, the
            app can no longer read or publish anything.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Availability</h2>
          <p>
            The tool is provided as is, without warranty. It may change or stop
            at any time.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Privacy</h2>
          <p>
            How data is handled is described in the{" "}
            <Link href="/kinghell-studio/privacy" className="text-primary hover:underline">
              KingHell Studio Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-bold text-2xl text-foreground mb-3">Contact</h2>
          <p>
            Questions about these terms can be sent through the{" "}
            <Link href="/#contact" className="text-primary hover:underline">
              contact form
            </Link>{" "}
            of xavieradda.dev. These terms are governed by French law.
          </p>
        </section>
      </div>
    </article>
  )
}
