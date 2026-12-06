import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { casinos } from "@/content/casinos";
import { CasinoCard } from "@/components/casino-card";
import { MelbetOffer } from "@/components/melbet-offer";
import { guideContent as comparison } from "@/content/casinos-comparison";
import {
  constructMetadata,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Best Aviator Casinos 2026: Compared, With Verified Terms and Bonuses",
  description:
    "Compare the leading casinos that offer SPRIBE Aviator: advertised bonuses, payment options, and what each casino is best for. We may earn a commission through affiliate links.",
  path: "/casinos",
});

const ratingCriteria = [
  {
    number: "01",
    title: "Licensing & Regulation",
    description:
      "Every casino on this list publishes a gambling license, typically from Curacao eGaming, the standard for crypto-focused operators. We also weigh how long the brand has been operating.",
  },
  {
    number: "02",
    title: "Payments",
    description:
      "We compare advertised minimum deposits, supported coins and cards, and the payout speeds each operator publishes. Crypto withdrawals are the fastest advertised option nearly everywhere.",
  },
  {
    number: "03",
    title: "Bonus Fairness",
    description:
      "A big headline bonus means little if the terms are hostile. We read the published bonus terms: wagering requirements, expiry, and whether crash games like Aviator are confirmed to contribute.",
  },
  {
    number: "04",
    title: "Game Variety & Aviator Quality",
    description:
      "We check whether the casino lists SPRIBE's Aviator or a lookalike crash title, and say which one it is. Where a casino runs its own crash game instead of SPRIBE's, we name the developer rather than blur the two, and we look at the surrounding lobby, features and mobile access so you are not stuck with a thin selection.",
  },
];

const baseFaqs = [
  {
    question: "How do you rank these Aviator casinos?",
    answer:
      "We compare casinos on four criteria: published licensing and track record, payment options, published bonus terms (including whether Aviator's wagering contribution is confirmed), and Aviator fit. We read operator terms and public documentation rather than relying on headline numbers. Casinos with clearer terms and a better Aviator fit rank higher.",
  },
  {
    question: "Are these casinos safe and legal to play at?",
    answer:
      "Casinos on this list publish offshore licenses, usually Curacao eGaming; Cybet operates under an Anjouan (Comoros) license, a weaker protection tier, which its review notes. Legality in your country depends on local law, and some operators restrict specific markets. Check both before signing up, and only gamble with money you can afford to lose.",
  },
  {
    question: "Do I need crypto to play at these casinos?",
    answer:
      "No. Every casino on the list accepts crypto, and most also accept Visa, Mastercard, and bank transfers. Crypto usually gives you the fastest advertised withdrawals and the lowest minimum deposits, but it is not required. TrustDice is the only operator here that is crypto-only with no fiat withdrawal option.",
  },
  {
    question: "How does this site make money?",
    answer:
      "We earn affiliate commissions when you sign up and play at a casino through our links, at no extra cost to you. That is how this site funds itself. The ranking order follows the four criteria on this page, and the disclosure applies to every casino link you see.",
  },
];

const casinoFaqs = [...baseFaqs, ...comparison.faqs];

export default function CasinosHubPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Casinos", url: "/casinos" },
  ]);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-15">
          <Image
            src="/images/casino-reviews.jpg"
            alt=""
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:pb-20 lg:pt-20">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <span aria-hidden>/</span>
            <span className="text-foreground">Casinos</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            Updated December 2026
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            Best Aviator Casinos
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            We compared the leading casinos for Aviator players and ranked them
            on bonus value, payment options, and how well each one fits
            different players. Where a casino hosts SPRIBE&apos;s Aviator we say
            so, and where it runs its own crash game instead we name the
            developer rather than blur the two. These are the {casinos.length} that made the
            list. We may earn a commission through affiliate links.
          </p>

          <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
            <span>
              <span className="font-semibold text-foreground">
                {casinos.length}
              </span>{" "}
              casinos compared
            </span>
            <span>
              <span className="font-semibold text-foreground">4</span> rating
              criteria
            </span>
            <span>
              Affiliate links{" "}
              <span className="font-semibold text-foreground">disclosed</span>
            </span>
          </div>
        </div>
      </section>

      {/* Casinos grid */}
      <section className="border-b border-border py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...casinos]
              .sort((a, b) => a.rank - b.rank)
              .map((casino) => (
                <CasinoCard key={casino.slug} casino={casino} page="casinos" />
              ))}
          </div>

          <MelbetOffer page="casinos" />

          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted-foreground">
            Sources and dates: BitStarz&apos;s homepage was re-checked on 30
            November 2026 (welcome package, game count and its own Crash title
            confirmed); 7Bit&apos;s bonus terms were re-verified on its own
            site on 29 October 2026, and BetFury&apos;s terms on 28 September 2026.
            Mirax, TrustDice and Cybet figures come from dated
            third-party reviews (June-October 2026) because those operator
            pages blocked automated checks. We did not deposit, play or
            withdraw funds. Always confirm the current offer and terms on the
            casino site. 18+ | Gamble responsibly.
          </p>
        </div>
      </section>

      {/* In-depth comparison (merged from /guides/best-aviator-casinos) */}
      <section className="border-b border-border py-16 lg:py-24">
        <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 sm:px-6">
          {comparison.sections.map((section, i) => (
            <div key={i}>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((para, j) => {
                  const Tag = /^\s*<(?:figure|div|table)\b/.test(para) ? "div" : "p";
                  return (
                    <Tag
                      key={j}
                      className="text-lg leading-relaxed text-muted-foreground [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-border [&_td]:p-3 [&_th]:border [&_th]:border-border [&_th]:p-3 [&_th]:text-left [&_figcaption]:mt-2 [&_figcaption]:text-sm [&_a]:underline"
                      dangerouslySetInnerHTML={{ __html: para }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How we rate */}
      <section className="border-b border-border bg-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              How We Rate Casinos
            </h2>
            <p className="mt-3 text-muted-foreground">
              We apply the same four criteria to every casino so the comparison
              stays fair.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ratingCriteria.map((criterion) => (
              <div
                key={criterion.number}
                className="relative overflow-hidden rounded-2xl border border-border bg-card p-8"
              >
                <span className="font-mono text-sm font-semibold text-primary/70">
                  {criterion.number}
                </span>
                <h3 className="mt-4 text-xl font-bold">{criterion.title}</h3>
                <p className="mt-3 text-muted-foreground">
                  {criterion.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Casino Questions
          </h2>
          <p className="mt-3 text-muted-foreground">
            Straight answers about how we rank casinos and what to expect when
            you sign up.
          </p>

          <div className="mt-10 space-y-4">
            {casinoFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(casinoFaqs)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
