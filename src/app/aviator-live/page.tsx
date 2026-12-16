import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema, constructMetadata, faqSchema } from "@/lib/seo";

const path = "/aviator-live";
const title = "Aviator Live: How to Read Live Bets, My Bets and Top";
const description = "Find the current round on desktop or mobile, look up your own cash-out and read the leaderboard. Learn what the live panels show and what they leave out.";
export const metadata: Metadata = constructMetadata({ title, description, path, dateModified: "2026-12-16" });

const panels = [
  { name: "Live Bets: who’s in this round?", text: "On desktop, look to the left of the game. On a phone, look below the Bet Panel. The rules describe this as the list of bets in the current round. Use it to follow that round; once the game has moved on, it’s the wrong place to look for your earlier cash-out." },
  { name: "My Bets: what happened to my bet?", text: "Open My Bets for your own betting history. If you remember cashing out before the plane flew away, look for your own entry rather than using the last multiplier on the flight display. A round can continue after you cash out. Its final multiplier and the multiplier at which your bet settled can be different." },
  { name: "Top: which results made the rankings?", text: "Top is a ranked view of past results. A list selected for big wins can answer “which results stood out?” It can’t tell you how often an ordinary bet wins. For that you’d need the bets that didn’t make the list, too." },
];
const faqs = [
  { question: "Can I watch an Aviator room here without signing in?", answer: "This page is a guide, not a live room. The simulator linked below runs practice rounds; it does not show an operator’s current flight or bets. The published game rules describe the panels inside the game, not a public spectator service." },
  { question: "Is the cash-out in chat the same as the crash point?", answer: "No. A cash-out records where a bet ended. The crash point is where the flight ended. The rules also describe automatic chat posts for large wins, so a message about a win need not be a tip from another player." },
  { question: "Can the live feed tell me when the plane will fly away?", answer: "No. According to the rules, the coefficient that ends the flight is set before the round starts. The fairness check lets you examine a finished round. It does not reveal the result of the flight you’re watching." },
];
const breadcrumb = breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Aviator Live", url: path }]);
const linkStyle = "font-medium text-primary underline underline-offset-4";

export default function AviatorLivePage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-muted-foreground"><Link href="/" className={linkStyle}>Home</Link><span aria-hidden="true">/</span><span aria-current="page">Aviator Live</span></nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm text-muted-foreground">Updated <time dateTime="2026-12-16">16 December 2026</time></p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight md:text-5xl">Aviator live: where to find a bet or cash-out</h1>
        <p className="mt-5 text-lg leading-relaxed">Looking for a bet you just saw? Open <strong>Live Bets</strong> if the flight is still going, <strong>My Bets</strong> if it was yours, or <strong>Top</strong> if you’re looking for a ranked result. Those panels show different things. None is a preview of the next flight.</p>
      </header>
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Which panel do you need?</h2>
        {panels.map(({name, text}) => <div key={name} className="mt-6 max-w-3xl"><h3 className="text-lg font-semibold">{name}</h3><p className="mt-2 leading-relaxed">{text}</p></div>)}
      </section>
      <section className="mt-10 max-w-3xl border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Reading a cash-out: the stake is part of the return</h2>
        <p className="mt-3 leading-relaxed">Suppose a player stakes €2 and cashes out at 1.50×. The return is €3, including the €2 stake, so the profit on that bet is €1. If the flight goes on to 4×, that player still receives €3. Someone who left a bet open until the plane flew away loses the stake instead. These are examples, not live results.</p>
        <p className="mt-3 leading-relaxed">A player’s Auto Cashout setting is a request to settle at a chosen multiplier if the flight reaches it. Seeing another player cash out doesn’t activate that setting for your bet. For the difference between a player’s target and a payout limit, see <Link className={linkStyle} href="/aviator-max-win">Aviator multipliers and payout limits</Link>.</p>
      </section>
      <section className="mt-10 max-w-3xl border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Questions about watching Aviator live</h2>
        {faqs.map(({question, answer}) => <div key={question} className="mt-5"><h3 className="text-lg font-semibold">{question}</h3><p className="mt-2 leading-relaxed">{answer}</p></div>)}
        <p className="mt-6 leading-relaxed">If you want to try the controls without staking money, use the <Link href="/how-to-play/demo" className={linkStyle}>free simulator</Link>. To see how that differs from a provider demo or a funded balance, read <Link href="/guides/aviator-demo-vs-real-money" className={linkStyle}>demo versus real-money Aviator</Link>.</p>
      </section>
      <footer className="mt-10 max-w-3xl border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
        <p><strong>Source:</strong> <a className={linkStyle} href="https://cdn.yesplay.bet/assets/documents/spribe-Aviator.pdf">Aviator game rules hosted by YesPlay (PDF, pages 1–2)</a>. The panel names and locations above refer to that version. We reviewed the rules, not a funded account.</p>
        <p className="mt-3">Real-money play is for adults of legal gambling age where permitted. You can lose your stake. This guide has no casino referral link.</p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </article>
  );
}
