import Link from "next/link";
import { breadcrumbSchema, constructMetadata, faqSchema, siteConfig } from "@/lib/seo";

const path = "/aviator-free-spins";
const title = "Aviator Free Spins: Which Offers Pay for an Aviator Bet?";
const description = "Slot spins and Aviator Free Bets pay for different games. See how to compare an offer’s eligible game, stake value, expiry and the balance that receives any winnings.";
const dateModified = "2026-12-18";
export const metadata = constructMetadata({ title, description, path, dateModified });

const rewards = [
  ["Slot free spins", "Spins on the slots listed in the offer. If it names only a reel game, none of those spins pays for an Aviator flight."],
  ["Aviator Free Bets", "Promotional stakes for Aviator. Look for the number of bets and the value of each one. Five bets tells you how many times you can use the award, not how much you can withdraw."],
  ["Bonus balance", "An amount to wager under the bonus rules. Check whether those funds can be used on Aviator. If they can, separately check how much an Aviator stake counts toward any wagering requirement."],
  ["Demo credits", "Practice money. You can try a cashout without spending your own money, but neither the credits nor demo winnings can be withdrawn."],
];
const faqs = [
  { question: "Where can I see an Aviator Free Bet I already have?", answer: "The Aviator rules published by YesPlay direct players to Game Menu > Free Bets to check their status. A Free Bets menu is not itself an award. Check the value, number remaining and use-by date for the bets assigned to you." },
  { question: "Can I turn unused slot spins into Aviator bets?", answer: "If the terms assign the spins to a slot, you cannot spend those spins on an Aviator round. Any winnings from the slot are a separate matter: the offer determines where they are credited and whether you can use or withdraw them." },
  { question: "Does “free bet” mean “no deposit”?", answer: "No. Free Bet describes what you receive. No deposit describes a condition for receiving it. Check whether you need to opt in, deposit or have qualifying play before the operator awards the bet." },
];
const heading = "mb-3 text-2xl font-semibold tracking-tight";
const link = "text-primary underline underline-offset-4";

export default function AviatorFreeSpinsPage() {
  const url = `${siteConfig.url}${path}`;
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: title, description, dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: siteConfig.name },
  };
  const crumbs = breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Aviator Free Spins", url: path }]);
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 leading-relaxed sm:px-6 md:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground"><Link className={link} href="/">Home</Link> / Aviator Free Spins</nav>
      <header>
        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-4 text-lg"><strong>A slot spin won’t pay for a flight in Aviator. An Aviator Free Bet will.</strong> Look at the eligible game before comparing the numbers on two bonus cards. A bundle of 100 spins on a named slot gives you no Aviator bets, even if the casino has Aviator in its lobby.</p>
        <p className="mt-3 text-sm text-muted-foreground">Updated <time dateTime={dateModified}>December 18, 2026</time></p>
      </header>
      <section className="mt-10">
        <h2 className={heading}>What does the offer put in your account?</h2>
        <dl className="divide-y divide-border rounded-xl border border-border px-5">{rewards.map(([name, detail]) => <div key={name} className="py-4"><dt className="font-semibold">{name}</dt><dd className="mt-1">{detail}</dd></div>)}</dl>
        <p className="mt-4">If you just want to see how the cashout button works, use <Link className={link} href="/how-to-play/demo">our virtual-credit simulator</Link>. You don’t need to qualify for a promotion to try it. If you want a promotional stake in the actual game, look for the words “Aviator Free Bet” in the terms and check that they apply to your account and country.</p>
      </section>
      <section className="mt-10">
        <h2 className={heading}>What happens when a Free Bet wins?</h2>
        <p><a className={link} href="https://spribe.co/engagement-tools">SPRIBE’s description of Free Bets</a> says players activate a special Aviator betting mode to use them. The developer says any winnings go into the player’s real-money balance. It does not say the unused bet can be exchanged for cash, or that its face value is included in those winnings.</p>
        <p className="mt-3">That distinction matters at cashout. On an ordinary cash bet, the <a className={link} href="https://cdn.yesplay.bet/assets/documents/spribe-Aviator.pdf">Aviator rules published by YesPlay (PDF)</a> calculate the return as the stake times the cashout multiplier. Before applying that calculation to a promotional bet, find the clause that says whether the stake is returned. If the terms don’t say, the multiplier alone won’t tell you how much money will reach your balance.</p>
      </section>
      <section className="mt-10">
        <h2 className={heading}>When “cashback” pays a bet instead of cash</h2>
        <p>In <a className={link} href="https://promo.betyangaonline.co.mw/aviator-cashback-en/">Betyanga’s published Malawi cashback terms</a>, the operator calculates the reward from qualifying weekly net losses on Aviator, not from every stake. The rate is 5%. What the operator credits on Monday is an Aviator Free Bet. The bet itself cannot be withdrawn; any winnings from using it are subject to the usual withdrawal terms.</p>
        <p className="mt-3">That is an example of how to read an offer, not a signup recommendation. A percentage explains how the operator sizes the award. To tell whether you get money back or another round of play, read what it promises to credit.</p>
      </section>
      <section className="mt-10">
        <h2 className={heading}>How to compare two bonus cards</h2>
        <p>Suppose one card says “20 free spins” and the other says “3 Aviator Free Bets.” If the first offer lists only a slot and you want to play Aviator, the smaller bundle is the one that funds the game you want. It isn’t necessarily the better deal: check the stake per bet and what you would have to spend to qualify. If neither card names the eligible game in its terms, don’t count either bundle as Aviator play.</p>
        <p className="mt-3">Check the dates separately, too. A deadline to claim an award answers “When must I accept it?” A deadline to use it answers “How long do I have to play?” Neither tells you when you can withdraw winnings. For that, look at the balance they enter, any turnover still required, and any cap on what you can transfer or withdraw.</p>
      </section>
      <section className="mt-10" aria-labelledby="questions"><h2 className={heading} id="questions">Questions about using free plays</h2>{faqs.map(f => <div key={f.question} className="mt-5"><h3 className="text-lg font-semibold">{f.question}</h3><p className="mt-1">{f.answer}</p></div>)}</section>
      <p className="mt-8 border-t border-border pt-4 text-sm text-muted-foreground">For adults of legal gambling age. You can lose money qualifying for a promotion. This guide compares published rules; it does not list offers available to claim.</p>
      {[article, faqSchema(faqs), crumbs].map(schema => <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
    </article>
  );
}
