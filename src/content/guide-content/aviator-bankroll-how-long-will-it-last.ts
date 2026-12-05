export const guideContent = {
  "sections": [
    {
      "heading": "Short answer",
      "paragraphs": [
        "With a $100 bankroll, how long you last depends on the stake, not on luck. At $1 per round with a 2x cashout, 100 rounds put $100 in play and cost about $3 on average. At $10 per round, a 100-round session puts $1,000 in play, costs about $30 on average, and ends with an empty bankroll in about 4 sessions out of 10.",
        "The figures come from our own simulation of a crash game with the published 97% RTP (chance of reaching multiplier M equals 0.97 / M), 100,000 sessions per row, one fixed stake, one fixed cashout, no stop-loss. It is a model of the game, not a test of any operator."
      ]
    },
    {
      "heading": "Expected cost is 3% of what you wager",
      "paragraphs": [
        "RTP of 97% means the average cost of play is 3% of the total amount staked. Total staked is stake times rounds, not the size of your bankroll. A $100 bankroll turned over ten times at $1 stakes costs about $30, the same as $1,000 of action.",
        "So the first lever is the number of rounds, and the second is the stake. Halving either halves the expected cost."
      ]
    },
    {
      "heading": "Simulation: $100 bankroll, 100 rounds, 2x cashout",
      "paragraphs": [
        "<div style=\"overflow-x:auto\"><table><caption>Simulated results, 100,000 sessions per row (model, 97% RTP, cashout at 2x)</caption><thead><tr><th scope=\"col\">Stake per round</th><th scope=\"col\">Total staked (100 rounds)</th><th scope=\"col\">Expected cost</th><th scope=\"col\">Average ending bankroll (of $100)</th><th scope=\"col\">Sessions that run out of money</th></tr></thead><tbody><tr><td>$1</td><td>$100</td><td>$3</td><td>97.0</td><td>0%</td></tr><tr><td>$2</td><td>$200</td><td>$6</td><td>94.0</td><td>0%</td></tr><tr><td>$5</td><td>$500</td><td>$15</td><td>85.2</td><td>8%</td></tr><tr><td>$10</td><td>$1,000</td><td>$30</td><td>76.3</td><td>42%</td></tr></tbody></table></div>",
        "The average ending bankroll is close to $100 minus 3% of the amount staked, as the math says. The spread is what changes. At $1 and $2 stakes almost every session finishes the 100 rounds. At $10 a $100 bankroll covers only 10 losing rounds in total, and losing rounds outnumber winning ones, so many sessions end early."
      ]
    },
    {
      "heading": "Higher cashout targets make this worse, not better",
      "paragraphs": [
        "A higher target does not improve the average. It wins less often, so more rounds in a row are losses. In the same simulation with a $5 stake, a 1.5x cashout ran out of money in about 2% of sessions, a 2x cashout in about 8%, and a 5x cashout in about 36%. The average ending bankroll was roughly the same, between $85 and $87.",
        "If you want sessions that last, use a lower target and a small stake. If you want a shot at big multipliers, accept that most sessions will end early."
      ]
    },
    {
      "heading": "A simple way to set your stake",
      "paragraphs": [
        "Decide the amount you are willing to lose in a session. Divide it by 50 for a stake that survives long dry spells. For a $100 session budget that is $2 per round. Stop when the budget is gone, and do not top up to chase it back. If you notice you are betting more after losses, take a break. Free help is available in the US at 1-800-GAMBLER.",
        "If you want to play for real money, the <a href=\"/casinos\">casino comparison</a> lists the operators we have checked, with the date of each check. Availability depends on your country, so read the operator's terms and its restricted-country list before you register. Partner links on that page may earn us a commission. You must be 18 or older, or the legal gambling age where you live."
      ]
    }
  ],
  "faqs": [
    {
      "question": "How long will $100 last in Aviator?",
      "answer": "At $1 per round, usually well over 100 rounds. At $10 per round, it often runs out within 100 rounds. In our model, a $10 stake with a 2x cashout ran out of money in about 42% of 100-round sessions."
    },
    {
      "question": "What is the average cost of playing Aviator?",
      "answer": "About 3% of the total amount staked, based on the published 97% RTP. Staking $1,000 over a session costs about $30 on average."
    },
    {
      "question": "Does a lower cashout target help me last longer?",
      "answer": "Yes, a little. The average cost stays the same, but you win more rounds, so losing streaks are shorter. In our model with a $5 stake, a 1.5x target ran out in about 2% of sessions against about 8% for 2x."
    },
    {
      "question": "Are these numbers from a real casino?",
      "answer": "No. They come from a simulation of the published RTP model. Real operators may differ in rounding, limits and game settings, so use them to compare stake sizes, not to predict results."
    }
  ]
};
