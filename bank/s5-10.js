/* Question bank, skill 5.10: Reading analyst ratings and price targets (D44, D62). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Implied upside = target ÷ price − 1. Target = multiple × forecast earnings (lesson 5.7) or a DCF (lesson 5.6). FactSet,
   September 2026: 59.9% Buy, 35.5% Hold, 4.7% Sell on S&P 500 stocks. FINRA Rule 2241: a target needs a reasonable basis, its
   valuation method and risks (c)(1)(B); analysts' pay can't be tied to specific investment-banking deals; reports disclose the
   firm's ratings mix and banking ties. SEC Regulation AC: analysts certify the views are their own. SEC 2003-54: ten firms, about
   $1.4 billion Global Research Analyst Settlement (including $432.5 million for independent research). Womack (1996, secondary
   summaries): sells drifted about −9% over six months, buys about +2.4% for a month; historical buy/sell skew about 6:1. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(Math.round(x), 0); }
  function c2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function d1(x) { return Math.round(x * 10) / 10; }
  function updown(x) { return (x >= 0 ? "+" : "−") + Math.abs(x) + "%"; }
  B.add("5.10", [
    // ---------- Level 1: Foundation ----------
    gen("5.10-01", 1, function (R) {
      var p = R.pick([20, 40, 50, 80, 100]), k = R.pick([0.8, 0.9, 1.1, 1.2, 1.25, 1.5]), t = Math.round(p * k), u = d1((t / p - 1) * 100), right = updown(u);
      return { q: "A stock trades at $" + p + " and an analyst's price target is $" + t + ". What does the target imply?",
        a: [right, "$" + t + " ÷ $" + p + " − 1 = " + right + "."],
        d: R.uniq(right, [[updown(-u), "Check the direction: the target is " + (t > p ? "above" : "below") + " the price."],
          [updown(d1((t / p - 1) * 100 * p / t)), "Divide by today's price, $" + p + ", not by the target."], ["$" + Math.abs(t - p), "That's the dollar gap, not the percentage."]]).slice(0, 3) };
    }),
    tf("5.10-02", 1, [
      ["Most published price targets look about 12 months ahead.", true, "The usual horizon."],
      ["A price target is where the analyst promises the stock will trade tomorrow.", false, "It's a 12-month estimate, not a promise."]]),
    gen("5.10-03", 1, function (R) {
      var mult = R.pick([12, 15, 18, 20, 25]), eps = R.pick([1.5, 2, 2.5, 3, 4]), right = c2(R, mult * eps);
      return { q: "An analyst values a stock at " + mult + " times forecast earnings of " + c2(R, eps) + " a share. What's the price target?",
        a: [right, mult + " × " + c2(R, eps) + " = " + right + "."],
        d: R.uniq(right, [[c2(R, mult / eps), "Multiply, don't divide."], [c2(R, mult + eps), "Multiply the multiple by earnings."], [c2(R, (mult + 2) * eps), "Use the analyst's multiple, " + mult + "."]]).slice(0, 3) };
    }),
    tf("5.10-04", 1, [
      ["Analyst ratings lean heavily to Buy: in September 2026, only about 5% of ratings on S&P 500 stocks were Sell.", true, "About 60% Buy, 35% Hold, 5% Sell."],
      ["Analyst ratings are split roughly evenly between Buy, Hold and Sell.", false, "About 60% Buy and only about 5% Sell."]]),
    mc("5.10-05", 1, [
      { q: "What does a sell-side analyst do?", a: ["Publishes research, ratings and price targets on companies for a bank or broker's clients", "The sell side sells research and trading services."],
        d: [["Manages a fund's money", "That's the buy side."], ["Sets the company's share price", "Buyers and sellers do."]] }]),
    tf("5.10-06", 1, [
      ["U.S. rules require a research price target to have a reasonable basis, with its valuation method and risks explained.", true, "FINRA Rule 2241."],
      ["Analysts can publish any price target without explaining it.", false, "The method and risks must be explained."]]),
    gen("5.10-07", 1, function (R) {
      var n = R.pick([10000, 12000, 12500]), b = R.pick([58, 60]), s = R.pick([4, 5]), right = R.count(n * s / 100) + " Sells";
      return { q: "Of " + R.count(n) + " analyst ratings on S&P 500 stocks, about " + b + "% are Buy, " + (100 - b - s) + "% Hold and " + s + "% Sell. Roughly how many are Sell?",
        a: [right, R.count(n) + " × " + s + "% = " + R.count(n * s / 100) + "."],
        d: R.uniq(right, [[R.count(n * b / 100) + " Sells", "That's the number of Buys."], [R.count(Math.round(n / 3)) + " Sells", "Ratings aren't split evenly."], [R.count(n * (100 - b - s) / 100) + " Sells", "That's the number of Holds."]]).slice(0, 3) };
    }),
    mc("5.10-08", 1, [
      { q: "A classmate says: \"Ten analysts rate it Buy, so it's a safe bet.\" The best reply?", a: ["\"Ratings lean to Buy anyway; check their assumptions, conflicts and what's already priced in.\"", "A Buy is one input, not an instruction."],
        d: [["\"Agreed: ten experts can't all be wrong.\"", "Ratings skew to Buy and can share the same blind spots."], ["\"Analysts are banned from having conflicts.\"", "Rules manage conflicts and require disclosure; they don't remove them."]] }]),
    tf("5.10-09", 1, [
      ["An analyst's bank may earn fees from the company the analyst rates, which is a conflict of interest.", true, "Read the disclosures."],
      ["Banks never do business with the companies their analysts cover.", false, "They often do: that's the conflict."]]),
    mc("5.10-10", 1, [
      { q: "Some firms rate stocks Outperform, Neutral or Underperform. Outperform is closest to…", a: ["Buy", "Scales differ across firms."],
        d: [["Hold", "That's Neutral."], ["Sell", "That's Underperform."]] }]),
    tf("5.10-11", 1, [
      ["A price target shows the analyst's assumptions, not a promise.", true, "Check the inputs."],
      ["A price target guarantees where the stock will trade.", false, "It's an estimate."]]),
    gen("5.10-12", 1, function (R) {
      var mult = R.pick([14, 16, 20, 24, 30]), eps = R.pick([2, 2.5, 3, 5]), t = mult * eps, right = mult + " times earnings";
      return { q: "An analyst's price target is " + c2(R, t) + " on forecast earnings of " + c2(R, eps) + " a share. What multiple is the analyst using?",
        a: [right, c2(R, t) + " ÷ " + c2(R, eps) + " = " + mult + "."],
        d: R.uniq(right, [[Math.round(t - eps) + " times earnings", "Divide the target by earnings; don't subtract."], [Math.round(t * eps) + " times earnings", "Divide; don't multiply."], [(mult + 5) + " times earnings", "Recompute: target ÷ earnings."]]).slice(0, 3) };
    }),
    tf("5.10-13", 1, [
      ["In U.S. research, analysts must certify that the views in a report are their own.", true, "SEC Regulation AC."],
      ["Analysts may publish views they don't hold, with no certification.", false, "They certify their views are their own."]]),
    mc("5.10-14", 1, [
      { q: "What must a U.S. research report disclose?", a: ["The firm's mix of Buy, Hold and Sell ratings, and its banking ties to the company", "FINRA Rule 2241."],
        d: [["The analyst's own portfolio returns", "Not required."], ["A guarantee of the target", "No guarantee is allowed."]] }]),
    tf("5.10-15", 1, [
      ["Trusting an analyst whose firm earns fees from a company is like trusting a restaurant review by a part-owner: check the reasoning.", true, "Incentives can tilt opinions."],
      ["A reviewer's stake in a restaurant makes the review more trustworthy.", false, "It's a conflict."]]),
    mc("5.10-16", 1, [
      { q: "What is a price target?", a: ["An analyst's estimate of where the stock should trade in about 12 months", "Usually a multiple times forecast earnings, or a DCF."],
        d: [["The price the company promises to reach", "Companies don't promise prices."], ["The highest price the stock ever reached", "That's history."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.10-20", 2, function (R) {
      var mult = R.pick([15, 20, 25]), eps = R.pick([2, 3, 4]), cut = R.pick([10, 20]), t = mult * eps, t2 = mult * eps * (1 - cut / 100), right = c2(R, t2);
      return { q: "A target of " + c2(R, t) + " rests on " + mult + " times forecast earnings of " + c2(R, eps) + ". If earnings come in " + cut + "% lower and the multiple holds, what's the target worth?",
        a: [right, mult + " × " + c2(R, eps * (1 - cut / 100)) + " = " + right + ": the target moves with the forecast."],
        d: R.uniq(right, [[c2(R, t), "Lower earnings lower the target."], [c2(R, t - cut), "Apply the " + cut + "% to earnings, then multiply."], [c2(R, (mult - cut / 10) * eps), "The multiple held; earnings fell."]]).slice(0, 3) };
    }),
    sc("5.10-21", 2, [
      { s: "A stock trades at $50. Bank A rates it Buy with a $65 target and helped the company sell bonds last year. Bank B rates it Hold with a $48 target.",
        p: [{ q: "Bank A's target implies…", a: ["30% upside", "$65 ÷ $50 − 1."], d: [["15% upside", "Recompute."], ["$15 downside", "The target is above the price."]] },
            { q: "Bank B's target implies…", a: ["4% downside", "$48 ÷ $50 − 1."], d: [["4% upside", "The target is below the price."], ["No change", "$48 isn't $50."]] },
            { q: "The best next step?", a: ["Read both disclosures and compare their earnings forecasts and multiples", "Check the assumptions and conflicts."], d: [["Follow Bank A: higher targets are better", "Higher isn't better-reasoned."], ["Average the targets and buy", "Averaging skips the reasoning."]] }] }]),
    tf("5.10-22", 2, [
      ["In 2003, ten big firms paid about $1.4 billion to settle charges over research tilted to win banking business.", true, "The Global Research Analyst Settlement."],
      ["Research conflicts have never led to enforcement action.", false, "The 2003 settlement was about exactly that."]]),
    gen("5.10-23", 2, function (R) {
      var ea = R.pick([3, 3.5, 4]), ma = R.pick([20, 22, 25]), eb = ea, mb = ma - R.pick([5, 6, 8]), ta = ea * ma, tb = eb * mb, right = "The multiple: both forecast " + c2(R, ea) + " of earnings";
      return { q: "Analyst A's target is " + c2(R, ta) + " (" + ma + " × " + c2(R, ea) + "). Analyst B's is " + c2(R, tb) + " (" + mb + " × " + c2(R, eb) + "). What drives the gap between them?",
        a: [right, "Same earnings forecast; A applies " + ma + " times and B " + mb + "."],
        d: [["The earnings forecast", "Both use " + c2(R, ea) + "."], ["Nothing: the targets are equal", c2(R, ta) + " versus " + c2(R, tb) + "."], ["The share price", "The targets don't depend on today's price."]] };
    }),
    mc("5.10-24", 2, [
      { q: "With so few Sell ratings, how is a Hold often read?", a: ["As a polite warning", "Sells are rare."],
        d: [["As a strong Buy", "It's the middle rating."], ["As a sign the analyst has no view", "It often signals caution."]] }]),
    tf("5.10-25", 2, [
      ["FINRA rules bar paying research analysts for specific investment-banking deals.", true, "A safeguard against conflicts."],
      ["Analysts can be paid a bonus for each banking deal their research helps win.", false, "That's barred."]]),
    gen("5.10-26", 2, function (R) {
      var p = R.pick([60, 80, 100, 120]), k = R.pick([0.85, 0.9, 0.95]), t = Math.round(p * k), u = d1((1 - t / p) * 100), right = "About " + u + "% downside";
      return { q: "A stock trades at $" + p + ". The analyst rates it Hold with a target of $" + t + ". What does the target imply?",
        a: [right, "$" + t + " ÷ $" + p + " − 1 = −" + u + "%. A Hold with a target below the price is a quiet warning."],
        d: R.uniq(right, [["About " + u + "% upside", "The target is below the price."], ["About " + d1((p / t - 1) * 100) + "% downside", "Divide by today's price."], ["No view: it's a Hold", "The target implies a fall."]]).slice(0, 3) };
    }),
    mc("5.10-27", 2, [
      { q: "A Buy note says: target $60, from 20 times our earnings estimate of $3.00. What two things should you check?", a: ["Whether earnings will really reach $3.00, and whether 20 times is justified", "The two inputs."],
        d: [["The analyst's university and the font", "Not relevant."], ["Only whether the stock rose yesterday", "History, not the inputs."]] }]),
    tf("5.10-28", 2, [
      ["Historically, downgrades have tended to move prices more than upgrades.", true, "Sells are rarer, so they carry more information."],
      ["Upgrades and downgrades always move prices by the same amount.", false, "Downgrades have tended to matter more."]]),
    mc("5.10-29", 2, [
      { q: "Why might an analyst hesitate to rate a company Sell?", a: ["The company might cut the analyst's access, and the bank might lose its business", "Built-in conflicts."],
        d: [["Sell ratings are illegal", "They're allowed."], ["Sell ratings can't have targets", "They can."]] }]),
    gen("5.10-30", 2, function (R) {
      var p = R.pick([40, 50, 60]), ts = R.shuffle([Math.round(p * 1.05), Math.round(p * 1.15), Math.round(p * 1.25), Math.round(p * 0.95)]), avg = (ts[0] + ts[1] + ts[2] + ts[3]) / 4, u = d1((avg / p - 1) * 100);
      var right = c2(R, avg) + ": about " + u + "% upside";
      return { q: "Four analysts' targets for a $" + p + " stock are $" + ts.join(", $") + ". What's the average (consensus) target, and the implied upside?",
        a: [right, "Average of the four, then ÷ $" + p + " − 1."],
        d: R.uniq(right, [["$" + Math.max.apply(null, ts) + ": about " + d1((Math.max.apply(null, ts) / p - 1) * 100) + "% upside", "That's the highest target only."],
          [c2(R, avg) + ": about " + u + "% downside", "The average is above the price."], ["$" + p + ": no upside", "Average the targets."]]).slice(0, 3) };
    }),
    tf("5.10-31", 2, [
      ["The consensus price target is the average of analysts' targets.", true, "Like the earnings consensus."],
      ["The consensus target is set by the stock exchange.", false, "It's an average of analysts' targets."]]),
    mc("5.10-32", 2, [
      { q: "What's the difference between the sell side and the buy side?", a: ["The sell side (banks, brokers) publishes research and trades for clients; the buy side (funds) invests money", "Different jobs."],
        d: [["The sell side only sells stocks; the buy side only buys", "The names don't mean that."], ["There is no difference", "They're different businesses."]] }]),
    tf("5.10-33", 2, [
      ["A Buy rating doesn't guarantee the stock rises: the good news may already be in the price.", true, "Lesson 5.8."],
      ["If most analysts rate a stock Buy, it must rise.", false, "Popular views are often priced in."]]),
    mc("5.10-34", 2, [
      { q: "An analyst upgrades a stock from Hold to Buy and raises the target. What should you look for in the note?", a: ["What changed in the assumptions: earnings forecast, multiple or risks", "The reasoning behind the change."],
        d: [["Nothing: an upgrade speaks for itself", "Check the reasoning."], ["The analyst's past targets only", "Check what changed now."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.10-40", 3, function (R) {
      var b = R.pick([55, 58, 60]), s = R.pick([4, 5]), right = "About " + Math.round(b / s) + " Buys for every Sell";
      return { q: "About " + b + "% of ratings on S&P 500 stocks are Buy and " + s + "% Sell. Roughly how many Buys are there for each Sell?",
        a: [right, b + " ÷ " + s + " ≈ " + Math.round(b / s) + ". Historically the skew was about 6 to 1; today it's even wider."],
        d: R.uniq(right, [["About 1 Buy for every Sell", "Buys far outnumber Sells."], ["About " + Math.round((100 - b - s) / s) + " Buys for every Sell", "That uses Holds, not Buys."], ["About 3 Buys for every Sell", "Recompute: " + b + " ÷ " + s + "."]]).slice(0, 3) };
    }),
    tf("5.10-41", 3, [
      ["A classic study found that after Sell recommendations, prices kept drifting down for about six months, by about 9%.", true, "Womack (1996)."],
      ["Studies show analyst Sells have no effect on prices.", false, "Sells have carried real information."]]),
    sc("5.10-42", 3, [
      { s: "Morning rating changes: a bank downgrades XYZ from Buy to Hold and cuts its target from $60 to $50. XYZ closed at $55. Few analysts cover it, and this is the bank's first downgrade of the name in years.",
        p: [{ q: "The new target implies…", a: ["About 9% downside", "$50 ÷ $55 − 1."], d: [["About 9% upside", "The target is below the price."], ["About 17% downside", "That's the cut in the target, not the gap to the price."]] },
            { q: "Why might XYZ move a lot on this?", a: ["Downgrades are rare, so they tend to carry more information", "Rarity signals conviction."], d: [["Downgrades never move stocks", "They often do."], ["Holds are stronger than Buys", "Hold is a step down."]] }] }]),
    mc("5.10-43", 3, [
      { q: "A company has just listed in an IPO. Why read research from its own underwriters with extra care?", a: ["Their firms earned fees on the deal, a clear conflict", "Read the disclosures."],
        d: [["Underwriters can't publish research", "They can, under rules."], ["IPO research is always negative", "It tends to be positive."]] }]),
    tf("5.10-44", 3, [
      ["A U.S. research report must disclose if the firm has recently been paid for investment-banking work for the company.", true, "FINRA Rule 2241 disclosures."],
      ["Banking fees from the covered company are private and never disclosed.", false, "They must be disclosed."]]),
    gen("5.10-45", 3, function (R) {
      var eps = R.pick([2, 3, 4]), g = R.pick([10, 15, 20, 25]), mult = R.pick([18, 20, 22]), fwd = eps * (1 + g / 100), right = c2(R, fwd * mult);
      return { q: "A company earned " + c2(R, eps) + " a share this year. The analyst forecasts " + g + "% growth next year and applies " + mult + " times next year's earnings. What's the target?",
        a: [right, c2(R, eps) + " × " + (1 + g / 100) + " = " + c2(R, fwd) + "; × " + mult + " = " + right + "."],
        d: R.uniq(right, [[c2(R, eps * mult), "Use next year's earnings, after growth."], [c2(R, eps * (1 + g / 100) * (mult - g / 5)), "Use the analyst's multiple, " + mult + "."], [c2(R, (eps + g / 100) * mult), "Grow earnings by " + g + "%, not by " + g / 100 + " dollars."]]).slice(0, 3) };
    }),
    tf("5.10-46", 3, [
      ["Part of the 2003 settlement paid for independent research for investors.", true, "About $432.5 million."],
      ["The 2003 settlement banned research analysts entirely.", false, "It changed the rules and funded independent research."]]),
    mc("5.10-47", 3, [
      { q: "An analyst's $90 target is 30 times earnings of $3, while close peers trade at 20 times. Your critique?", a: ["Paying 50% above peers needs a strong reason: faster growth, higher returns or lower risk (lesson 5.7)", "Challenge the multiple."],
        d: [["None: higher targets are bolder", "Bold isn't the same as reasoned."], ["The earnings figure must be wrong", "The question is the multiple."]] }]),
    tf("5.10-48", 3, [
      ["Firms use different rating words (Overweight, Outperform, Buy), so compare what each firm's scale means.", true, "Scales vary."],
      ["Every firm uses exactly the same three rating words.", false, "Scales vary."]]),
    mc("5.10-49", 3, [
      { q: "Which research note is most useful to a skeptical investor?", a: ["One that shows its earnings forecasts, the multiple or DCF behind the target, bull and bear cases and the risks", "Checkable reasoning."],
        d: [["One with the highest target", "High isn't the same as well reasoned."], ["One with only a rating and no reasoning", "Nothing to check."]] }]),
    tf("5.10-50", 3, [
      ["A large gap between one analyst's forecast and the consensus is worth investigating: it may be insight or a mistake.", true, "Ask why it differs."],
      ["Forecasts far from the consensus are always wrong.", false, "Sometimes they're the insight."]]),
    mc("5.10-51", 3, [
      { q: "You see a Buy with a target 30% above the price. What should you do before acting?", a: ["Check its forecasts against the consensus, its multiple against peers, the disclosures and what's already priced in", "Treat it as an input."],
        d: [["Buy immediately: 30% is a lot", "A target isn't a promise."], ["Ignore it entirely: all research is useless", "It's a useful input."]] }])
  ]);
})(window.P0Bank);
