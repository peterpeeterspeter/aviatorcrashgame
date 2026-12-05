import { affiliateHref } from "@/lib/affiliate-links";

type Operator = {
  slug: string;
  name: string;
  summary: string;
  terms: string;
  guideHref: string;
  cta: string;
};

// Facts below come from each operator's own terms or from casinos.ts, checked 5 Dec 2026.
// No IP geolocation: the page cannot tell where a reader lives.
const OPERATORS: Operator[] = [
  {
    slug: "melbet",
    name: "Melbet",
    summary:
      "Sportsbook and casino under one account. Third-party reviews report Aviator by SPRIBE in the casino section; confirm it in your own account.",
    terms:
      "Melbet's terms list these forbidden territories: Australia, Curacao, France, the Netherlands, Spain, the USA, the UK, Aruba, Bonaire and Saba.",
    guideHref: "/guides/aviator-at-melbet",
    cta: "Register at Melbet",
  },
  {
    slug: "1xpartners",
    name: "1xBet",
    summary:
      "Large sportsbook and casino with many crash games and an advertised $1 minimum deposit. Check withdrawal times for your payment method.",
    terms:
      "1xBet's terms list these forbidden territories: Australia, Curacao, France, the Netherlands, Spain, the USA, the UK, Aruba, Bonaire and Saba.",
    guideHref: "/guides/aviator-at-1xbet",
    cta: "Register at 1xBet",
  },
];

export function WherePlay({ page }: { page: string }) {
  return (
    <section
      aria-labelledby="where-to-play-title"
      className="rounded-2xl border border-border bg-card p-6"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Where to play Aviator
      </p>
      <h2 id="where-to-play-title" className="mt-2 text-xl font-bold">
        Ready to play for real money?
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        These two operators are our current picks. Check that online gambling is legal where
        you live and that your country is not on the operator&apos;s restricted list before you
        register.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {OPERATORS.map((op) => (
          <div key={op.slug} className="flex flex-col rounded-xl border border-border p-4">
            <h3 className="font-semibold text-foreground">{op.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{op.summary}</p>
            <p className="mt-2 text-xs text-muted-foreground">{op.terms}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`${affiliateHref(op.slug)}?src=${encodeURIComponent(page)}`}
                rel="sponsored nofollow"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                {op.cta}
              </a>
              <a
                href={op.guideHref}
                className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-2.5 text-sm font-semibold"
              >
                Read our notes
              </a>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        18+ or the legal gambling age where you live. We may earn a commission through the
        register links. Gambling can lose your money; set a limit first.{" "}
        <a href="/casinos" className="underline">
          Full comparison
        </a>
        .
      </p>
    </section>
  );
}
