export const guideContent = {
  sections: [
    {
      heading: "The short answer",
      paragraphs: [
        "Every cashout target in Aviator has the same long-run house edge, about 3%. The published 97% return to player means that if you always cash out at multiplier M, the chance a round reaches M is about 0.97 divided by M. At 2x that is 48.5%. At 10x it is 9.7%. At 100x it is about one round in a hundred.",
        "The number that actually changes with your target is how long you wait and how much you put through the game before you get paid. That is where the practical difference between a 2x and a 100x target lives, and it is what this page works through.",
      ],
    },
    {
      heading: "Where the 0.97 divided by M rule comes from",
      paragraphs: [
        "Return to player is a long-run average: across a very large number of rounds, the game pays back 97 units for every 100 staked. If you always cashed out at exactly M, you would collect M times your stake with probability p and nothing the rest of the time. Your average return per unit staked is therefore M times p. Setting that equal to 0.97 gives p = 0.97 / M.",
        "That is a model derived from one published figure, not a recording of any operator's rounds. <a href=\"https://spribe.co/games/aviator\" target=\"_blank\" rel=\"noopener noreferrer\">SPRIBE advertises 97% for Aviator</a>, and operators that host the games repeat the family figure: <a href=\"https://7bitcasino.com/spribe\" target=\"_blank\" rel=\"noopener noreferrer\">7Bit's SPRIBE collection page</a> states that \"Spribe games return around 97% of wagers on average\" (checked 20 December 2026). That is a provider-family statement, not a per-title measurement, so treat 97% as the advertised input to the model rather than a figure anyone verified round by round. If a casino publishes a different RTP for the version it runs, the probabilities shift with it.",
        "One consequence worth naming: the curve puts about 3% of rounds at an immediate 1.00x crash, because 0.97 / 1.00 leaves 3% that never reach even 1.00x. That follows from the same input rather than from watching a lobby, and it is the reason instant crashes feel far more common than a tidy ladder of multipliers suggests.",
      ],
    },
    {
      heading: "Your odds at every common cashout target",
      paragraphs: [
        "The table applies 0.97 / M across the targets players actually use. \"One in\" is the reciprocal, so it describes the long-run frequency of a round reaching that target or higher. Treat it as a rate, not a schedule: it says nothing about when the next one arrives.",
        "<div style=\"overflow-x:auto\" tabindex=\"0\" role=\"region\" aria-label=\"Aviator cashout target probabilities\"><p>Scroll horizontally on a narrow screen.</p><table style=\"min-width:560px;width:100%;border-collapse:collapse\"><caption>Aviator round reaching at least M, model from 97% RTP</caption><thead><tr><th scope=\"col\">Cashout target</th><th scope=\"col\">Chance a round reaches it</th><th scope=\"col\">Roughly 1 round in</th><th scope=\"col\">Expected rounds to the first hit</th></tr></thead><tbody><tr><td>1.5x</td><td>64.7%</td><td>2</td><td>1.5</td></tr><tr><td>2x</td><td>48.5%</td><td>2</td><td>2.1</td></tr><tr><td>3x</td><td>32.3%</td><td>3</td><td>3.1</td></tr><tr><td>5x</td><td>19.4%</td><td>5</td><td>5.2</td></tr><tr><td>10x</td><td>9.7%</td><td>10</td><td>10.3</td></tr><tr><td>20x</td><td>4.85%</td><td>21</td><td>20.6</td></tr><tr><td>50x</td><td>1.94%</td><td>52</td><td>51.5</td></tr><tr><td>100x</td><td>0.97%</td><td>103</td><td>103.1</td></tr></tbody></table></div>",
        "The relationship is exactly proportional, so doubling the target halves the chance: 10x is 9.7%, 20x is 4.85%, 50x is 1.94%. That is the whole reason high targets are rare rather than merely generous, and it is why the ladder gets steep faster than most players expect.",
      ],
    },
    {
      heading: "Why every target still has the same 3% edge",
      paragraphs: [
        "Expected value is the average result per round if you played the same way forever. At target M you win (M minus 1) times your stake with probability 0.97 / M and lose one stake otherwise. Working it through: 0.485 x 1 - 0.515 x 1 = -0.03 at 2x, and 0.0097 x 99 - 0.9903 x 1 = -0.03 at 100x. The answer is identical at every rung.",
        "This is the part most multiplier guides get wrong in spirit even when they get it right in arithmetic. A 2x target is not \"safer\" in expected-value terms and a 100x target is not \"better\". They cost the same 3% per unit staked. What changes is the shape of the ride: at 2x your results cluster tightly around a small loss, and at 100x you lose one stake on roughly 99 of every 100 rounds and occasionally collect a large one.",
        "The standard deviation of a single round makes that concrete. Staking one unit, a 2x target has a standard deviation of about 1.0 unit; a 10x target about 3.0; a 100x target about 9.8. Same mean, wildly different spread.",
      ],
    },
    {
      heading: "How long you wait for the first hit",
      paragraphs: [
        "Hit rate and waiting time are the same fact stated two ways, but waiting time is the one that affects your session. Because rounds are independent, the number of rounds until the next hit follows a geometric distribution. The average wait is 1 / p rounds, but the average is pulled up by long tails, so the median is the more honest description of a typical wait.",
        "At 10x the average wait is about 10 rounds and the median about 7. At 100x the average is about 103 rounds and the median about 71, with a 90th-percentile wait of roughly 236 rounds. One session in ten targeting 100x waits longer than that before its first hit.",
        "This is why \"I have waited 80 rounds, it must be close\" is not reasoning. The distribution has no memory. A wait of 80 rounds is entirely ordinary at 100x, and the next round is still 0.97%.",
      ],
    },
    {
      heading: "What a high target costs you in turnover",
      paragraphs: [
        "The cost of chasing a target is not the target itself, it is the stake you put through the game while waiting. Expected turnover before the first hit is 1 / p rounds, so at 10x you will typically stake about 10 times your bet size waiting, and at 100x about 103 times.",
        "At a 3% edge, that turnover carries a matching expected cost. At a one-unit stake, chasing 10x costs about 0.31 units of expected loss before the first hit; chasing 100x costs about 3.09 units. If your bet size is $1, that is roughly $3 of expected loss waiting for a 100x that pays $100.",
        "This reframes the real decision. A 100x target is not unaffordable because the payout is small. It is unaffordable when your bankroll cannot absorb about 100 stakes of ordinary waiting, which is exactly what a high-target player who sizes bets for low-target play runs into.",
        "<div style=\"overflow-x:auto\"><table><caption>Expected turnover and cost before the first hit, one-unit stake, model</caption><thead><tr><th scope=\"col\">Target</th><th scope=\"col\">Rounds waited (average)</th><th scope=\"col\">Turnover before first hit</th><th scope=\"col\">Expected cost at 3%</th></tr></thead><tbody><tr><td>2x</td><td>2.1</td><td>2.06 units</td><td>0.06 units</td></tr><tr><td>5x</td><td>5.2</td><td>5.15 units</td><td>0.15 units</td></tr><tr><td>10x</td><td>10.3</td><td>10.31 units</td><td>0.31 units</td></tr><tr><td>50x</td><td>51.5</td><td>51.55 units</td><td>1.55 units</td></tr><tr><td>100x</td><td>103.1</td><td>103.09 units</td><td>3.09 units</td></tr></tbody></table></div>",
        "These are expectations, not guarantees. Half of all 100x hunts finish before 71 rounds, and 10% run past 236. Budget for the tail, not the average.",
      ],
    },
    {
      heading: "Streaks: what is normal and what is not a signal",
      paragraphs: [
        "Because rounds are independent, a run of k misses at your target happens with probability (1 - p)^k. At 2x, the miss probability is 0.515, so four misses in a row occur about 7% of the time and ten in a row about 0.13%. At 10x the miss probability is 0.903, so ten misses in a row are ordinary at about 36%, and even 30 in a row happens about 4.7% of the time.",
        "Streaks are not evidence of a rigged game and they are not evidence that a hit is due. Both readings project a memory onto a process that does not have one. What streaks do change is your bankroll path, and that is real even when the underlying odds are not.",
        "The honest use of this is sizing, not prediction. If you cannot survive the 90th-percentile wait at your chosen target, the target is too high for your stake, regardless of how the last twenty rounds looked.",
      ],
    },
    {
      heading: "Choosing a target you can actually fund",
      paragraphs: [
        "Start from the loss you are willing to accept in a session, not from the multiplier you want to see. The expected cost of a session is 3% of total turnover, and turnover is stake times rounds. Halving either the stake or the number of rounds halves the expected cost.",
        "Then check the wait. If you target 10x, plan for at least 23 rounds of misses (the 90th percentile) without it changing your decisions. If you target 100x, plan for about 236. A useful rule of thumb is one fiftieth of your session budget per round, which keeps a long dry spell survivable; our <a href=\"/guides/aviator-bankroll-management\">bankroll management guide</a> takes that further, and the <a href=\"/guides/aviator-bankroll-how-long-will-it-last\">simulation of a $100 bankroll</a> shows how quickly a $10 stake empties it.",
        "Auto Cashout exists so the decision does not have to be made under pressure in the moment. Whether a specific operator implements it the way you expect is a separate question — our <a href=\"/guides/aviator-auto-cashout-guide\">auto-cashout guide</a> covers the settings to check.",
      ],
    },
    {
      heading: "What this model does not tell you",
      paragraphs: [
        "The 0.97 / M curve is a consequence of one published number. It is not a measurement of any casino's rounds, and we have not recorded thousands of real rounds to check it. Other pages present these numbers as if they had been checked against real rounds. Ours have not been, and the curve does not depend on that check: it follows from the RTP alone.",
        "It also says nothing about a payout cap, a maximum stake or a withdrawal limit, which are operator rules rather than game mathematics. Those are separate documents and separate questions; our <a href=\"/aviator-max-win\">max win and payout limit guide</a> explains how to read them.",
        "And it says nothing about whether a multiplier can be predicted. It cannot. If you want the reasoning for that, the <a href=\"/guides/aviator-predictor-apps-truth\">predictor app guide</a> covers the claim directly, and the <a href=\"/guides/aviator-provably-fair\">provably fair guide</a> explains how rounds can be verified after the fact without being foreseen.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the chance of reaching 2x in Aviator?",
      answer:
        "About 48.5%, or just under one round in two. It comes from the published 97% RTP using p = 0.97 / M. That is a model, not a measurement of any operator's rounds.",
    },
    {
      question: "What are the odds of 10x or 100x?",
      answer:
        "About 9.7% for 10x, roughly one round in ten, and about 0.97% for 100x, roughly one round in a hundred. Because the chance is 0.97 / M, doubling the target exactly halves it: 20x is 4.85% and 50x is 1.94%.",
    },
    {
      question: "Does a higher cashout target pay better?",
      answer:
        "No. Every target carries the same 3% house edge per unit staked. A higher target pays less often and much more when it does. What changes is variance and how long you fund the wait, not the expected return.",
    },
    {
      question: "How long should I expect to wait for a 100x?",
      answer:
        "In the model, about 103 rounds on average and 71 at the median, with one hunt in ten running past roughly 236 rounds. Waiting 80 rounds without a hit is normal, not a signal that one is due.",
    },
    {
      question: "Is a 2x more likely after several misses?",
      answer:
        "No. Rounds are independent and the probability stays about 48.5% on every round regardless of what happened before. Four misses in a row happen about 7% of the time and ten about 0.13%.",
    },
    {
      question: "Can I hit a high multiplier with a small bankroll?",
      answer:
        "You can, but the maths makes it expensive to wait. Chasing 100x at a one-unit stake carries about 3.09 units of expected loss before the first hit, and one hunt in ten takes more than 236 rounds. Size the stake so the dry spell is survivable.",
    },
  ],
};
