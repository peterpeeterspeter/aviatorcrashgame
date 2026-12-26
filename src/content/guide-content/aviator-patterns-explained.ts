export const guideContent = {
  sections: [
    {
      heading: "The short answer",
      paragraphs: [
        "There is no pattern in Aviator results that tells you what the next round will do, and you can show that from the game's own published numbers rather than from a study. SPRIBE publishes a 97% return to player for Aviator. For a crash game with that return, the chance a round reaches multiplier M is about 0.97 divided by M. That single relation reproduces the whole distribution of crash points, and a distribution like that has no memory: the previous ten rounds cannot change the odds of the eleventh.",
        "We did not record rounds at an operator to write this page. Earlier versions of it claimed a 10,000-round analysis that never happened; that claim is gone, and what follows is built from the model and from what the fairness mechanism actually does. If you want to check a specific operator yourself, the section on running your own test shows how many rounds you would need before the result meant anything.",
      ],
    },
    {
      heading: "Why players see patterns that are not there",
      paragraphs: [
        "Human brains are pattern-matching machines. Spotting the rustle in the grass that might be a predator is a survival skill, and the same machinery fires when you watch a multiplier ladder scroll past. Five low crashes in a row feels like information. It is a feeling about your own attention, not a property of the game.",
        "The trap is that random sequences are far lumpier than intuition expects. Ask someone to write down 200 random coin flips and they will almost always produce too few long runs, because they correct for streaks that randomness does not correct for. Real randomness clusters. In a game where roughly half of rounds fall below 2x, runs of six, eight and ten misses are not anomalies. They are the arithmetic working normally, which is exactly why they feel meaningful when you are the one living through them.",
      ],
    },
    {
      heading: "What the 0.97 divided by M rule actually implies",
      paragraphs: [
        "Return to player is a long-run average: across a very large number of rounds the game pays back 97 units for every 100 staked. If you always cashed out at exactly M, you would collect M times your stake with probability p and nothing the rest of the time, so your average return per unit staked is M times p. Setting that equal to 0.97 gives p = 0.97 / M. <a href=\"https://spribe.co/games/aviator\" target=\"_blank\" rel=\"noopener noreferrer\">SPRIBE advertises 97% for Aviator</a>; operators hosting the game repeat a provider-family figure around the same value, which is an advertised input rather than a per-title measurement.",
        "Applied across the ladder, the rule produces the whole shape of the game. About 3% of rounds fail to reach even 1.00x, which is why instant crashes feel so common. The median crash point is about 1.94x, so half of all rounds end below that. One round in ten reaches 10x, and one in a hundred reaches 100x. None of those numbers required watching a lobby; they follow from the single published figure.",
        "<div style=\"overflow-x:auto\" tabindex=\"0\" role=\"region\" aria-label=\"Aviator crash point distribution under the 97% RTP model\"><p>Scroll horizontally on a narrow screen.</p><table style=\"min-width:560px;width:100%;border-collapse:collapse\"><caption>Where Aviator rounds actually land, model from 97% RTP</caption><thead><tr><th scope=\"col\">Crash point</th><th scope=\"col\">Share of rounds</th><th scope=\"col\">Roughly 1 round in</th></tr></thead><tbody><tr><td>Exactly 1.00x</td><td>3.0%</td><td>33</td></tr><tr><td>Between 1.00x and 1.50x</td><td>32.3%</td><td>3</td></tr><tr><td>Between 1.50x and 2.00x</td><td>16.2%</td><td>6</td></tr><tr><td>Between 2.00x and 3.00x</td><td>16.2%</td><td>6</td></tr><tr><td>Between 3.00x and 5.00x</td><td>12.9%</td><td>8</td></tr><tr><td>Between 5.00x and 10.0x</td><td>9.7%</td><td>10</td></tr><tr><td>Between 10.0x and 100x</td><td>8.7%</td><td>11</td></tr><tr><td>100x or higher</td><td>0.97%</td><td>103</td></tr></tbody></table></div>",
        "Two consequences matter for the pattern question. First, the shape is fixed and predictable in aggregate while individual rounds stay unpredictable, so \"the distribution is stable\" and \"you cannot call the next round\" are both true at once. Second, because the tail is long, the mean crash point is not a useful summary: it rises the further you extend the truncation, while the median stays at 1.94x. Anyone quoting an average crash point is really telling you where they cut the tail off.",
      ],
    },
    {
      heading: "Why a due round is never due",
      paragraphs: [
        "The gambler's fallacy is the belief that past results shift future odds. In Aviator the mechanism rules it out directly. The published SPRIBE Aviator rules state that before the start of each round a provably fair random number generator generates the coefficient at which the plane will fly away, and that you can check the honesty of that generation yourself from the History tab. The coefficient is fixed in advance, not adjusted as bets come in or as a streak develops.",
        "Our <a href=\"/guides/aviator-provably-fair\">provably fair guide</a> walks through verifying a round yourself, including how the server seed, client seed and nonce combine. The detail that matters here is that the inputs contain nothing about what happened in earlier rounds. A run of ten misses leaves the next round at exactly the probability it always had, which for a 2x target is 48.5% and does not move.",
        "This is the most expensive belief in the game, because it drives the specific behaviours that turn a small expected loss into a fast one: raising the stake after losses, holding out for a multiplier because one is owed, and abandoning a cashout plan mid-session. Every one of those loses money in expectation, and none of them is supported by anything in the generator.",
      ],
    },
    {
      heading: "Hot streaks, cold streaks and why clusters are normal",
      paragraphs: [
        "Players talk about hot and cold sessions, and it is true that any real sample produces clusters. In 10,000 rounds at a 48.5% hit rate for 2x, you should expect roughly 341 runs of four or more consecutive misses, about 24 runs of eight or more, and around six runs of ten or more. A dozen misses in a row happens about twice per 10,000 rounds. Someone playing through one of those runs experiences it as the game turning cold.",
        "<div style=\"overflow-x:auto\"><table><caption>Expected long miss streaks at a 2x target across 10,000 rounds, model</caption><thead><tr><th scope=\"col\">Consecutive misses</th><th scope=\"col\">Chance the streak starts on a given round</th><th scope=\"col\">Expected runs in 10,000 rounds</th></tr></thead><tbody><tr><td>4 or more</td><td>7.0%</td><td>about 341</td></tr><tr><td>6 or more</td><td>1.9%</td><td>about 90</td></tr><tr><td>8 or more</td><td>0.49%</td><td>about 24</td></tr><tr><td>10 or more</td><td>0.13%</td><td>about 6</td></tr><tr><td>12 or more</td><td>0.034%</td><td>about 2</td></tr></tbody></table></div>",
        "That table is the whole hot-and-cold phenomenon. It is not a mode the game enters; it is the expected output of independent rounds with a fixed probability. The reason it feels like a mode is that you only notice the run while you are inside it, and you remember the ten-round drought far longer than the ten unremarkable rounds before it.",
      ],
    },
    {
      heading: "The pattern-hunting trap that actually catches people",
      paragraphs: [
        "If you go looking for a pattern in Aviator results, you will probably find one. That is not a paradox; it is a statistical certainty. Test enough combinations and something will clear a conventional significance threshold by chance alone. Scan ten multipliers, three time windows and two round parities and you have run 60 comparisons. At the usual 5% threshold you should expect about three false positives, and the chance of at least one is roughly 95%.",
        "This is the <a href=\"https://en.wikipedia.org/wiki/Multiple_comparisons_problem\" target=\"_blank\" rel=\"noopener noreferrer\">multiple comparisons problem</a>, and it is the engine behind most pattern claims you will read. The tell is a pattern described precisely but never tested on data collected afterwards. A rule derived from a sample and then checked against the same sample has proved nothing at all.",
        "It is also why the deleted 10,000-round claim on this page was a problem beyond honesty. A stated sample implies a method. Reporting that 49% of rounds reached 2x, 32% reached 3x and 9.6% reached 10x sounds like measurement, but those are the model's own outputs rounded, which is why they lined up with the theoretical curve so neatly. Reproducing a formula is not evidence about a game.",
      ],
    },
    {
      heading: "How many rounds would a real test need?",
      paragraphs: [
        "Suppose you genuinely wanted to know whether an operator's Aviator matches the advertised 97%. The question is not whether you can collect rounds; it is how many you need before the answer distinguishes anything. At a 48.5% hit rate for 2x, a sample of 100 rounds carries a standard error of about 5 percentage points, so a 95% interval runs from roughly 39% to 58%. That range is consistent with almost any plausible game, and with a badly broken one too.",
        "<div style=\"overflow-x:auto\"><table><caption>Precision of a 2x hit-rate measurement, model with p = 0.485</caption><thead><tr><th scope=\"col\">Rounds collected</th><th scope=\"col\">95% interval around 48.5%</th><th scope=\"col\">What it can rule out</th></tr></thead><tbody><tr><td>100</td><td>38.7% to 58.3%</td><td>Nothing useful</td></tr><tr><td>1,000</td><td>45.4% to 51.6%</td><td>Only gross deviations</td></tr><tr><td>10,000</td><td>47.5% to 49.5%</td><td>A shift of about 1 point</td></tr><tr><td>100,000</td><td>48.2% to 48.8%</td><td>A shift of about 0.3 points</td></tr></tbody></table></div>",
        "To detect a genuine one-percentage-point deviation with reasonable confidence you would need roughly 20,000 rounds; half a point needs close to 80,000. At a fast crash game that is days of continuous play at one table, and it is far more than any forum post or video test has ever collected. A few hundred rounds, the usual basis for a pattern claim, can barely separate a fair game from a coin toss with the wrong weighting.",
        "A better use of that effort is checking the fairness inputs rather than the output. Our <a href=\"/guides/aviator-provably-fair\">verification guide</a> shows how to hash-check a round, which tests the mechanism directly instead of inferring it from a sample too small to conclude anything.",
      ],
    },
    {
      heading: "What to do instead of reading patterns",
      paragraphs: [
        "Treat the distribution as a planning tool, not a prediction tool. The <a href=\"/guides/aviator-multiplier-guide\">multiplier guide</a> sets out the probability, waiting time and turnover cost at every common target. A 2x target hits about half the time and costs very little to wait for; a 100x target hits about once in 103 rounds on average, with a median wait of 71 rounds and a one-in-ten chance of waiting past 236. Those are the numbers that should shape your stake, because they describe how long your money has to last.",
        "For sizing, the <a href=\"/guides/aviator-bankroll-how-long-will-it-last\">bankroll simulation</a> shows what different stakes do to a fixed budget, and the <a href=\"/guides/aviator-bankroll-management\">bankroll management guide</a> covers the practical version. Our <a href=\"/guides/aviator-2x-probability\">2x probability page</a> goes deeper on miss streaks at a single target.",
        "Two things are worth refusing outright. Telegram signal groups and predictor apps sell a pattern that cannot exist, and the <a href=\"/guides/aviator-signals-explained\">signals guide</a> and <a href=\"/guides/aviator-predictor-apps-truth\">predictor app review</a> cover how those operations work. And no result pattern justifies raising your stake; see the <a href=\"/guides/aviator-betting-systems-tested\">betting systems breakdown</a> for why progression staking does not fix a negative expectation.",
        "If you want to play for real money, the <a href=\"/casinos\">casino comparison</a> lists the operators we have checked, with the date of each check. Availability depends on your country, so read the operator's terms and its restricted-country list before you register. Partner links on that page may earn us a commission. You must be 18 or older, or the legal gambling age where you live. If gambling is costing you more than you can afford, <a href=\"https://www.gambleaware.org/\" target=\"_blank\" rel=\"noopener noreferrer\">GambleAware</a> and <a href=\"https://www.gamblingtherapy.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Gambling Therapy</a> offer free, confidential help.",
      ],
    },
  ],
  faqs: [
    {
      question: "Are there patterns in Aviator results?",
      answer:
        "No usable ones. The published 97% RTP implies that the chance a round reaches multiplier M is about 0.97 divided by M, and a distribution like that carries no memory from round to round. Streaks you see are the expected output of independent rounds, not a signal about the next one.",
    },
    {
      question: "If Aviator crashes low several times in a row, is a high round more likely next?",
      answer:
        "No. This is the gambler's fallacy. Each crash point comes from a hash of the server seed, client seed and nonce, with nothing carried over from the previous round. The chance of reaching 2x stays at about 48.5% regardless of what happened before.",
    },
    {
      question: "Did this site analyse 10,000 Aviator rounds?",
      answer:
        "No. An earlier version of this page claimed that analysis, and the claim was removed because no such sample was recorded. The numbers here come from the 0.97 divided by M relation implied by the published RTP, and the page labels them as a model rather than a measurement.",
    },
    {
      question: "How many Aviator rounds do I need to test a pattern?",
      answer:
        "Far more than most people collect. At a 48.5% hit rate for 2x, 100 rounds give a 95% interval of roughly 39% to 58%, which rules out almost nothing. Detecting a one-percentage-point deviation needs about 20,000 rounds, and half a point needs close to 80,000.",
    },
    {
      question: "Why do so many people report finding a working pattern?",
      answer:
        "Because testing many combinations guarantees false positives. Sixty comparisons at a 5% significance threshold produce about three chance hits and a roughly 95% probability of at least one. A pattern derived from a sample and then checked against the same sample has not been tested at all.",
    },
    {
      question: "What is the average Aviator crash point?",
      answer:
        "There is no stable average. Because the tail is long, the mean rises with the truncation you apply, while the median stays at about 1.94x. Use the median and the per-target probabilities instead of an average crash point.",
    },
  ],
};
