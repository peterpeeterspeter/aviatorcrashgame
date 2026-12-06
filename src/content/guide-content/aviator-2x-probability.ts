export const guideContent = {
  "sections": [
    {
      "heading": "The short answer",
      "paragraphs": [
        "A round of Aviator reaches 2.00x or higher about 48.5% of the time. That is just under one round in two. The number comes from the published return to player: SPRIBE lists Aviator at 97% RTP, and for a crash game with that return the chance that a round reaches multiplier M is about 0.97 divided by M. For M = 2 that is 0.97 / 2 = 0.485.",
        "This is a model, not a measurement. We did not record rounds at an operator for this article. If you track your own rounds, a few hundred is far too few to tell 48.5% from 50%, so do not read much into a short session either way."
      ]
    },
    {
      "heading": "How the 0.97 / M rule works",
      "paragraphs": [
        "RTP says that over a very long run, the game pays back 97 cents for every dollar staked. If a player always cashes out at M, they win M times their stake with probability p and nothing otherwise. Average return is M x p. Setting that equal to 0.97 gives p = 0.97 / M.",
        "That also means every cashout target has the same long-run edge for the house, about 3%. A 2x target wins more often than a 10x target, but pays less when it wins. Neither one beats the other on average. Our <a href=\"/guides/aviator-multiplier-guide\">multiplier guide</a> covers the full table."
      ]
    },
    {
      "heading": "How often you will miss 2x in a row",
      "paragraphs": [
        "If one round misses 2x with probability 0.515, then k misses in a row happen with probability 0.515 to the power k. Rounds are independent, so earlier misses do not make a 2x more likely next time. The table shows how fast the streaks fade, and why short dry spells are normal.",
        "<div style=\"overflow-x:auto\"><table><caption>Chance of k straight rounds below 2.00x (model, 97% RTP)</caption><thead><tr><th scope=\"col\">Rounds in a row</th><th scope=\"col\">Probability</th><th scope=\"col\">Roughly 1 in</th></tr></thead><tbody><tr><td>1</td><td>51.5%</td><td>2</td></tr><tr><td>2</td><td>26.5%</td><td>4</td></tr><tr><td>3</td><td>13.7%</td><td>7</td></tr><tr><td>4</td><td>7.0%</td><td>14</td></tr><tr><td>5</td><td>3.6%</td><td>28</td></tr><tr><td>6</td><td>1.9%</td><td>53</td></tr><tr><td>8</td><td>0.5%</td><td>204</td></tr><tr><td>10</td><td>0.13%</td><td>770</td></tr></tbody></table></div>",
        "Seeing five misses in a row is therefore not a sign that the game is rigged or that a 2x is due. It happens about once every 28 starting points. Over a few hundred rounds you will see several streaks of six or more."
      ]
    },
    {
      "heading": "The chance of at least one 2x in a short run",
      "paragraphs": [
        "The flip side is reassuring for the player who wants to see a hit. In 3 rounds the chance of at least one 2x or better is about 86.3%. In 5 rounds it is about 96.4%. In 10 rounds it is above 99.8%.",
        "What matters for your wallet is the stake, not the hit rate. If you bet $5 per round with a 2x cashout, you win $5 about 48.5% of the time and lose $5 about 51.5% of the time. The average result per round is a loss of 3% of the stake, which is 15 cents."
      ]
    },
    {
      "heading": "What to do with this",
      "paragraphs": [
        "Pick a cashout target that you can live with for the length of your session, and size the stake so that a dry spell of 6 to 8 rounds does not hurt. Our <a href=\"/guides/aviator-bankroll-management\">bankroll guide</a> shows how to size it. Treat predictor apps and signal groups with suspicion: nothing in the math above can be predicted ahead of a round, see <a href=\"/guides/aviator-predictor-apps-truth\">why predictors cannot work</a>.",
        "If you want to play for real money, the <a href=\"/casinos\">casino comparison</a> lists the operators we have checked, with the date of each check. Availability depends on your country, so read the operator's terms and its restricted-country list before you register. Partner links on that page may earn us a commission. You must be 18 or older, or the legal gambling age where you live."
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the probability of hitting 2x in Aviator?",
      "answer": "About 48.5%, based on the published 97% RTP and the rule that the chance of reaching M is about 0.97 divided by M. It is a model, not a measurement of any one operator."
    },
    {
      "question": "Is a 2x more likely after several misses?",
      "answer": "No. Rounds are independent. The odds of a 2x on the next round stay at about 48.5% whatever happened before."
    },
    {
      "question": "How many rounds in a row can miss 2x?",
      "answer": "Four in a row happens about 7% of the time and six in a row about 1.9% of the time. Ten in a row is rare, about 1 in 770, but over thousands of rounds it will happen."
    },
    {
      "question": "Does a 2x cashout have a better edge than a higher target?",
      "answer": "No. Under the same model every target has the same long-run house edge of about 3%. The target only changes how often you win and how large the swings are."
    }
  ]
};
