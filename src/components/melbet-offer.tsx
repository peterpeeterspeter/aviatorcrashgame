import { affiliateHref, MELBET_PROMOTION, type MelbetPage } from "@/lib/affiliate-links";

export function MelbetOffer({ page }: { page: MelbetPage }) {
  return (
    <section
      aria-labelledby="melbet-offer-title"
      className="mt-8 rounded-2xl border border-border bg-card p-6"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Affiliate partner
      </p>
      <h2 id="melbet-offer-title" className="mt-2 text-2xl font-bold tracking-tight">
        Melbet: register or get the app
      </h2>
      <p className="mt-3 text-muted-foreground">
        Use promo code{" "}
        <code className="select-all rounded bg-secondary px-2 py-1 font-semibold text-foreground">
          {MELBET_PROMOTION.code}
        </code>{" "}
        when signing up. Check the current offer and code eligibility at Melbet.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={affiliateHref("melbet", page)}
          rel="sponsored nofollow"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground"
        >
          Register at Melbet
        </a>
        <a
          href={affiliateHref("melbet-app", page)}
          rel="sponsored nofollow"
          className="inline-flex items-center justify-center rounded-xl border border-border px-6 py-3.5 font-semibold"
        >
          Download Melbet App
        </a>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        The download link is for Melbet&apos;s casino app, not a standalone Aviator
        app. Availability and promotions depend on your region. 18+ | Terms apply.
        We may earn a commission through these links.
      </p>
    </section>
  );
}
