# Article plan from GA4 + Search Console (5 Dec 2026)

Status: proposal for review. Nothing here is live and no page content is changed in this PR.

## Data used

- GA4 property 493911335 (aviatorcrashgame.com), 7 Nov to 4 Dec 2026, read only.
- Search Console, https://www.aviatorcrashgame.com/ (URL-prefix property), 6 Nov to 3 Dec 2026, web search, read only.

## What the data says

GA4, 904 sessions, 0 key events, $0 revenue (no conversion is measured yet):

| Source | Sessions | Engaged | Avg engagement |
| --- | --- | --- | --- |
| Direct | 540 | 44% | 35 s |
| chatgpt.com (AI assistant) | 346 | 66% | 1 m 05 s |
| Organic search (Google 5, DuckDuckGo 4, Bing 1, other) | 13 | 69% | 3 m 09 s |
| Referral, unassigned | 5 | low | low |

Top landing pages (all sources): /guides/aviator-provably-fair 254, /guides/aviator-predictor-apps-truth 189, / 159, /guides/aviator-patterns-explained 33, /how-to-play 30, /casinos 23, /guides/how-to-play-aviator 20, /guides/aviator-legal-countries 14.

Search Console: 6 clicks, 550 impressions, CTR 1.1%, average position 13.7. Impressions rise since 29 Nov (about 90 a day on 2 Dec).
- Queries (impressions, all 0 clicks): aviator casinos 142, best aviator casinos 56, aviator bonus terms 16, how to play aviator 13, best aviator gambling sites 6, aviator 2x probability 6. Brand queries with 1 to 3 impressions: aviator in 1xbet, aviator 1xbet review, aviator bitstarz, mirax aviator.
- Pages: /casinos 201 impressions and 0 clicks, /guides/aviator-multiplier-guide 130 impressions and 2 clicks, /guides/best-aviator-casinos 39 impressions and 0 clicks.
- Countries (clicks/impressions): India 2/82, South Africa 1/48, Brazil 1/10, Canada 1/10, United States 0/183.

## Reading it

1. Most readers do not come from search. About 38% come from ChatGPT answers, and they read (66% engaged). Almost all of the rest is Direct, which is probably not a real audience (short visits, unknown source). Treat 346 ChatGPT sessions as the real audience today.
2. The pages that get read are informational (provably fair, predictor apps, patterns). People arrive with a question about whether Aviator is fair or whether predictors work. The money pages (/casinos, best-aviator-casinos) get impressions but no clicks.
3. Google intent is commercial ("aviator casinos") but the site sits at positions where nobody clicks.
4. Sample sizes are small. These are directions, not proof. Not checked: the landing-page split for chatgpt.com only (the table above is all sources), and country split in GA4.

## Plan

Order is by expected effect on affiliate clicks. All links go through /go/[slug]?src=<page> so GA4 and the partner portals can show which page produced a click.

1. Make /casinos the page that answers "aviator casinos" and "best aviator casinos".
   - Rewrite title and meta description around those two queries and the 2026 date; keep verified-date labels on every offer.
   - /guides/best-aviator-casinos is merged into /casinos (decided, see below).
2. Add a short, honest "where to play" block to the three pages ChatGPT readers land on: provably-fair, predictor-apps-truth, patterns-explained. One paragraph linking to the operator comparison with the per-page SubID link, no promises about winnings. The shared template already has a next-steps box to /casinos; the block adds context-specific text.
3. Operator pages for the brand queries, written from verified facts only: 1xBet (aviator in 1xbet, 1xbet review), Mirax, BitStarz (exists as a comparison, check it ranks for "aviator bitstarz"). Each states what is confirmed, with date and source.
4. Support pages for small queries: bonus terms and wagering (extend aviator-bonus-wagering), how to play (consolidate /how-to-play and /guides/how-to-play-aviator, same overlap issue as in step 1), 2x probability (keep the "hypothetical odds" label).
5. Measurement. GA4 has 0 key events. Mark the outbound /go/ click as a key event first; without it none of the above can be judged. Check again after 28 days with the same two reports.

## Decisions (Peter, 5 Dec 2026)

- Target market: United States.
- Merge /casinos and /guides/best-aviator-casinos. /casinos stays as the single page (it holds the impressions and the links). The guide's content moves into /casinos, /guides/best-aviator-casinos redirects to it (308), internal links point to /casinos and the guide leaves the sitemap. Prepared in a separate PR for review.

## Still open

- The sentence saying the comparison does not recommend these operators to readers in NL, BE, UK, US and India is removed from the merged /casinos text (Peter, 5 Dec 2026: the goal is conversion). The statements that the comparison is for adults of legal age in permitted markets and that no local authorisation is certified stay. Not changed: other guides still quote BetFury's own terms that exclude residents of some countries (for example aviator-vs-crazy-time, aviator-vs-dice, aviator-vs-chicken-road). Those are the operator's terms, so they are left as factual statements unless Peter says otherwise.
- Is the 540 Direct sessions a known source (test traffic, redirect, app)?

## Superseded question (answered)

- Target market and merge decision: answered above.
