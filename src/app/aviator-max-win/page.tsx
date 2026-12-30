import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema, constructMetadata, faqSchema } from "@/lib/seo";

const title = "Aviator Max Win: Multipliers, Odds & Payout Limits";
const description =
  "Calculate Aviator's gross payout and net profit, see how rarely 100x occurs at the published 97% RTP, and check whether the operator's limit applies to one bet or a whole day.";
const path = "/aviator-max-win";

export const metadata: Metadata = constructMetadata({ title, description, path });

const faqs = [
  {
    question: "What is the max win on Aviator?",
    answer:
      "There is no single payout figure you can use across operators. A successful cash-out pays the stake times the cash-out multiplier before any applicable limits. Check the operator's Aviator rules and its payout schedule for the limit on one bet.",
  },
  {
    question: "Does a payout cap trigger Auto Cashout?",
    answer:
      "A payout cap limits the amount paid. Auto Cashout is a separate game control: in YesPlay's published Aviator rules, you turn it on and enter a multiplier. The payout cap is not that setting.",
  },
  {
    question: "Does a $1 cash-out at 100x mean $100 in profit?",
    answer:
      "No. Before any applicable limits, a successful $1 cash-out at 100x returns $100 in total, including the stake. The profit is $99. This is an arithmetic example, not a verified ceiling or a prediction.",
  },
  {
    question: "How often does Aviator reach 100x?",
    answer:
      "Rarely. At the published 97% RTP, the probability that a round reaches a given multiplier is roughly RTP divided by that multiplier, so 100x works out to about 0.97% — around 1 round in 103. The same arithmetic gives about 9.7% for 10x and 48.5% for 2x. These are derived from the RTP, not observed counts from a specific operator, so treat them as approximate.",
  },
  {
    question: "Why can an operator offer such high multipliers?",
    answer:
      "Because they are rare, and because the 3% house edge applies to every stake regardless of the multiplier. A round reaching 100x pays a lot, but only about 0.97% of rounds get there, so the expected return stays at the RTP. The size of a maximum multiplier tells you nothing about how often it occurs.",
  },
  {
    question: "Is a daily maximum the most one Aviator bet can pay?",
    answer:
      "Not necessarily. A daily limit can cover multiple settled bets and products, while the limit on one Aviator bet can be lower. Look for the relevant payout-schedule entry and check whether the amount refers to total payout or net winnings.",
  },
];

const linkClass = "font-semibold text-primary underline underline-offset-4";

export default function AviatorMaxWinPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Aviator Max Win", url: path },
  ]);

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className={linkClass}>Home</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">Aviator Max Win</span>
          </nav>
          <p className="text-sm font-medium text-primary">Updated December 2026</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A high multiplier tells you what a successful cash-out is worth before any limits. It does not tell you what an operator will pay on one bet. To find that figure, check the game rules for settlement and the operator&apos;s payout schedule for the monetary limit.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
        <section aria-labelledby="calculate-payout" className="space-y-4">
          <h2 id="calculate-payout" className="text-2xl font-bold tracking-tight">How to calculate an Aviator payout</h2>
          <p className="leading-relaxed text-muted-foreground">
            The <a className={linkClass} href="https://cdn.yesplay.bet/assets/documents/spribe-Aviator.pdf">Aviator rules published by YesPlay (PDF)</a> say a successful cash-out returns the bet multiplied by the cash-out multiplier. If the plane flies away before you cash out, you lose the stake.
          </p>
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6">
            <p className="font-semibold">Example: $1 at 100x</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              A successful cash-out at 100x on a $1 bet gives a gross return of $100 and a net profit of $99, before any applicable limits. If you miss the cash-out, the return is $0 and the loss is $1. The example does not establish how often 100x occurs or the highest multiplier in the game.
            </p>
          </div>
        </section>

        <section aria-labelledby="odds" className="space-y-4">
          <h2 id="odds" className="text-2xl font-bold tracking-tight">How rare is a max win?</h2>
          <p className="leading-relaxed text-muted-foreground">
            Aviator&apos;s published RTP is 97%, which leaves a 3% house edge. From that figure you can estimate how often a round reaches a given multiplier: the probability is roughly the RTP divided by the multiplier. This is arithmetic derived from the RTP, not a count of rounds at any particular operator.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="mb-2 text-left font-medium">Approximate chance of reaching each multiplier at 97% RTP</caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b border-border p-2">Multiplier</th>
                  <th scope="col" className="border-b border-border p-2">Rough chance of reaching it</th>
                  <th scope="col" className="border-b border-border p-2">About 1 round in</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["2x", "48.5%", "2"],
                  ["10x", "9.7%", "10"],
                  ["100x", "0.97%", "103"],
                ].map(([mult, chance, oneIn]) => (
                  <tr key={mult}>
                    <th scope="row" className="border-b border-border p-2 font-normal">{mult}</th>
                    <td className="border-b border-border p-2">{chance}</td>
                    <td className="border-b border-border p-2">{oneIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            This is why a large maximum multiplier is not evidence of frequent large wins. Roughly 99 rounds out of 100 never reach 100x, and those are the rounds where a stake is lost. The 3% house edge applies to every stake, at every multiplier, so a rare jackpot does not shift the expected return.
          </p>
        </section>

        <section aria-labelledby="limits" className="space-y-4">
          <h2 id="limits" className="text-2xl font-bold tracking-tight">Four limits that get confused</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              ["Stake limit", "How much you can wager. A maximum stake is not a maximum win."],
              ["Game multiplier ceiling", "The highest coefficient the game can display, if the rules specify one. It is expressed as a multiplier, not a currency amount."],
              ["Payout limit", "A monetary limit on what the operator pays. Check whether it covers one bet, one game or a whole settlement day, and whether it refers to gross payout or net winnings."],
              ["Auto Cashout target", "In YesPlay's published rules, this is the multiplier you enter after activating Auto Cashout. It is not a payout cap."],
            ].map(([label, meaning]) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-5">
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{meaning}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="operator-terms" className="space-y-4">
          <h2 id="operator-terms" className="text-2xl font-bold tracking-tight">How to read an operator&apos;s payout rules</h2>
          <p className="leading-relaxed text-muted-foreground">
            <a className={linkClass} href="https://yesplay.bet/terms">YesPlay&apos;s South African terms</a> give a useful example: section 1.9.3 states a ceiling per customer per settlement day across products. That is not the maximum win on one Aviator bet. Section 1.9.6 points to a separate payout schedule for specific limits. We could not verify an Aviator-specific figure from that schedule, so the daily ceiling is not a substitute for it.
          </p>
          <ol className="list-decimal space-y-2 pl-6 leading-relaxed text-muted-foreground">
            <li>Find the rules for the exact Aviator game at the operator you&apos;re checking.</li>
            <li>In the payout schedule, look for the limit on a single bet and then for any separate daily ceiling.</li>
            <li>Check the currency and whether the figure includes your stake. A withdrawal limit tells you how much you can move out, not how the bet settles.</li>
          </ol>
          <p className="leading-relaxed text-muted-foreground">
            For the steps on the game screen, see our <Link className={linkClass} href="/how-to-play">Aviator controls guide</Link>. If you&apos;re comparing operators, start with our <Link className={linkClass} href="/casinos">Aviator casino reviews</Link> and check the current payout terms before choosing.
          </p>
          <p className="text-sm text-muted-foreground">
            A high potential payout doesn&apos;t change what you can afford to lose. See our <Link className={linkClass} href="/responsible-gambling">responsible gambling guide</Link> for help setting limits.
          </p>
        </section>

        <section aria-labelledby="frequently-asked-questions" className="space-y-4">
          <h2 id="frequently-asked-questions" className="text-2xl font-bold tracking-tight">Aviator max win FAQ</h2>
          {faqs.map(({ question, answer }) => (
            <div key={question} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-semibold">{question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
            </div>
          ))}
        </section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}
