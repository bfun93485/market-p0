/* Question bank, skill 5.12: Pitching a stock in 90 seconds (D44, D62). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Six parts (skill map, branch 5): the idea (buy or sell, which stock), view versus consensus (what the price assumes, lesson 5.8),
   the catalyst (a dated event, lesson 5.9), the valuation (target and method, lessons 5.6 and 5.7), the risks, and what would prove
   it wrong (the exit point). FINRA Rule 2241(c)(1)(B): research targets need a reasonable basis, their valuation method and risks.
   Arithmetic: upside = target ÷ price − 1; reward-to-risk = (target − price) ÷ (price − exit); a short gains (price − target) ÷ price.
   Sunny Cup example: 20 × $3 = $60 versus $48 today, 25% upside. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function d1(x) { return Math.round(x * 10) / 10; }
  B.add("5.12", [
    // ---------- Level 1: Foundation ----------
    gen("5.12-01", 1, function (R) {
      var mult = R.pick([15, 18, 20, 24]), eps = R.pick([2, 2.5, 3, 4]), t = mult * eps, p = Math.round(t * R.pick([0.75, 0.8, 0.9])), u = d1((t / p - 1) * 100);
      var right = "About " + u + "% upside";
      return { q: "Your pitch values a stock at " + mult + " times your earnings estimate of " + c2(R, eps) + ". The stock trades at $" + p + ". What upside are you pitching?",
        a: [right, mult + " × " + c2(R, eps) + " = " + c2(R, t) + "; " + c2(R, t) + " ÷ $" + p + " − 1 ≈ " + u + "%."],
        d: R.uniq(right, [["About " + d1((1 - p / t) * 100) + "% upside", "Divide by today's price, $" + p + "."], ["About " + u + "% downside", "Your value is above the price."], ["$" + d1(t - p) + " of upside", "That's dollars; the question asks for a percentage."]]).slice(0, 3) };
    }),
    tf("5.12-02", 1, [
      ["A desk pitch usually runs 60 to 90 seconds.", true, "Short and structured."],
      ["A good pitch takes at least half an hour.", false, "Desk pitches are 60 to 90 seconds."]]),
    gen("5.12-03", 1, function (R) {
      var p = R.pick([40, 50, 60, 70, 100]), up = R.pick([20, 25, 30]), dn = R.pick([5, 8, 10]), t = p * (1 + up / 100), x = p * (1 - dn / 100), rr = d1(up / dn);
      var right = "About " + rr + " to 1";
      function m(v) { return R.money(Math.round(v * 100) / 100); }
      return { q: "You pitch a $" + p + " stock with a target of " + m(t) + " and an exit if it falls to " + m(x) + ". Roughly what's the reward-to-risk ratio?",
        a: [right, "(" + m(t) + " − $" + p + ") ÷ ($" + p + " − " + m(x) + ") = " + m(t - p) + " ÷ " + m(p - x) + " ≈ " + rr + "."],
        d: R.uniq(right, [["About " + d1(dn / up) + " to 1", "Upside over downside, not the other way."], ["About 1 to 1", "The target is further away than the exit."], ["About " + (up + dn) + " to 1", "Divide, don't add."]]).slice(0, 3) };
    }),
    tf("5.12-04", 1, [
      ["A catalyst is a dated event, such as an earnings report, that can show the market it's wrong.", true, "It answers \"why now?\""],
      ["A catalyst is any reason you like the company.", false, "It's a dated event."]]),
    mc("5.12-05", 1, [
      { q: "Which is NOT one of the six parts of a pitch?", a: ["A promise of how much the listener will make", "Never promise a result."],
        d: [["The catalyst", "One of the six."], ["What would prove you wrong", "One of the six."]] }]),
    tf("5.12-06", 1, [
      ["\"It's a great company\" isn't a pitch, because the market already knows.", true, "Lesson 5.8."],
      ["Saying a company is great is a complete pitch.", false, "The price may already reflect it."]]),
    gen("5.12-07", 1, function (R) {
      var e = R.pick([2, 3, 4]), g1 = R.pick([3, 4, 5]), g2 = g1 + R.pick([3, 4, 5]), ec = e * (1 + g1 / 100), ey = e * (1 + g2 / 100), diff = d1((ey / ec - 1) * 100);
      var right = c2(R, ey) + ", about " + diff + "% above the consensus";
      return { q: "A company earned " + c2(R, e) + " a share. The consensus expects " + g1 + "% growth next year; your research says " + g2 + "%. What's your estimate, and how does it compare?",
        a: [right, "Yours " + c2(R, e) + " × " + (1 + g2 / 100) + " versus the consensus " + c2(R, ec) + "."],
        d: R.uniq(right, [[c2(R, ec) + ", in line with the consensus", "That's the consensus estimate."], [c2(R, ey) + ", about " + (g2 - g1 + 5) + "% above the consensus", "Recompute: " + c2(R, ey) + " ÷ " + c2(R, ec) + " − 1."],
          [c2(R, e * (1 + (g2 - g1) / 100)) + ", about " + diff + "% above the consensus", "Grow from " + c2(R, e) + " at your " + g2 + "%."]]).slice(0, 3) };
    }),
    mc("5.12-08", 1, [
      { q: "Why is a pitch more than an opinion?", a: ["It makes a case others can check: the view versus consensus, a catalyst, a valuation and an exit", "Checkable and testable."],
        d: [["It isn't: a pitch is just what you feel about the company", "Feelings can't be checked."], ["Because it's said with confidence", "Confidence isn't evidence."]] }]),
    tf("5.12-09", 1, [
      ["Stating the risks up front makes a pitch more convincing, not less.", true, "Listeners trust someone who knows how they could be wrong."],
      ["A strong pitch should hide the risks.", false, "State them."]]),
    mc("5.12-10", 1, [
      { q: "What does \"view versus the consensus\" mean in a pitch?", a: ["Where your expectation differs from what the price already assumes, and why", "Your edge."],
        d: [["Repeating what most analysts think", "That's the consensus, already priced in."], ["Your view of the market's mood", "It's about the specific stock."]] }]),
    tf("5.12-11", 1, [
      ["A pitch should never promise a result.", true, "Targets are estimates with risks."],
      ["A good pitch guarantees the listener a profit.", false, "Never promise results."]]),
    gen("5.12-12", 1, function (R) {
      var p = R.pick([40, 50, 60, 80, 100]), dn = R.pick([8, 10, 12, 15]), x = p * (1 - dn / 100), right = c2(R, x);
      return { q: "You buy at $" + p + " and say you'll exit if the stock falls " + dn + "% below your entry. At what price would you get out?",
        a: [right, "$" + p + " × (1 − " + dn / 100 + ") = " + right + "."],
        d: R.uniq(right, [[c2(R, p * (1 + dn / 100)), "That's " + dn + "% above."], [c2(R, p - dn), "Take " + dn + "% of $" + p + ", not $" + dn + "."], [c2(R, p * dn / 100), "That's the size of the fall, not the exit price."]]).slice(0, 3) };
    }),
    tf("5.12-13", 1, [
      ["\"What would prove you wrong\" sets the fact or price at which you'd get out.", true, "It limits losses."],
      ["A pitch shouldn't say when you'd sell.", false, "It should set an exit."]]),
    mc("5.12-14", 1, [
      { q: "Which pitch line is a valuation?", a: ["\"At 20 times my $3 estimate, it's worth $60 versus $48 today.\"", "Target plus method."],
        d: [["\"The CEO is very impressive.\"", "That's an opinion."], ["\"The stock fell last week.\"", "That's history."]] }]),
    tf("5.12-15", 1, [
      ["\"I love their app and everyone uses it\" is an opinion, not a pitch.", true, "It skips the price, catalyst and risks."],
      ["Loving a product is enough reason to pitch its stock.", false, "The price may already reflect it."]]),
    mc("5.12-16", 1, [
      { q: "Which line states a risk?", a: ["\"The main risk is coffee costs rising faster than prices.\"", "What could go against you."],
        d: [["\"The stock is cheap.\"", "That's a view."], ["\"Earnings come out in March.\"", "That's a catalyst."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.12-20", 2, function (R) {
      var p = R.pick([50, 60, 100]), bull = Math.round(p * 1.5), base = Math.round(p * 1.15), bear = Math.round(p * R.pick([0.7, 0.75])), pb = R.pick([20, 25]), pbase = 100 - 2 * pb;
      var ev = (bull * pb + base * pbase + bear * pb) / 100, u = d1((ev / p - 1) * 100), right = c2(R, ev) + ": about " + u + "% upside";
      return { q: "Your pitch for a $" + p + " stock has a bull case of $" + bull + " (" + pb + "%), a base case of $" + base + " (" + pbase + "%) and a bear case of $" + bear + " (" + pb + "%). What's the probability-weighted value?",
        a: [right, pb / 100 + " × " + bull + " + " + pbase / 100 + " × " + base + " + " + pb / 100 + " × " + bear + " = " + c2(R, ev) + "."],
        d: R.uniq(right, [["$" + base + ": about " + Math.round((base / p - 1) * 100) + "% upside", "Weight in the bull and bear cases too."],
          ["$" + bull + ": about 50% upside", "That's the best case only."], [c2(R, ev) + ": about " + u + "% downside", "The value is above the price."]]).slice(0, 3) };
    }),
    sc("5.12-21", 2, [
      { s: "\"Buy Lumen Bikes. The price assumes 3% sales growth; its new e-bike line should deliver 8%. The catalyst is the April sales report. At 18 times my $4 estimate, it's worth $72 versus $60 today. The main risk is a price war. If e-bike orders fall two quarters in a row, I'm wrong and I'd sell.\"",
        p: [{ q: "Which sentence is the view versus the consensus?", a: ["\"The price assumes 3% sales growth; its new e-bike line should deliver 8%.\"", "A specific disagreement."], d: [["\"Buy Lumen Bikes.\"", "That's the idea."], ["\"The main risk is a price war.\"", "That's a risk."]] },
            { q: "What upside is pitched?", a: ["20%", "$72 ÷ $60 − 1."], d: [["About 17%", "Divide by $60, the price."], ["12%", "That's $12 in dollars, not a percentage."]] },
            { q: "What would prove the pitch wrong?", a: ["E-bike orders falling two quarters in a row", "The stated exit."], d: [["The stock dipping 1% one day", "Not the stated test."], ["Nothing could", "It names a test."]] }] }]),
    tf("5.12-22", 2, [
      ["A pitch should show its valuation method so listeners can check the inputs.", true, "Checkable, like research targets."],
      ["The valuation method is private and shouldn't be shared.", false, "Show it."]]),
    gen("5.12-23", 2, function (R) {
      var p = R.pick([60, 80, 100]), t = Math.round(p * R.pick([1.2, 1.3, 1.4])), ul = d1((t / p - 1) * 100), x = Math.round(p * 0.9), shares = R.pick([100, 200, 500]), loss = (p - x) * shares, right = "$" + R.count(loss);
      return { q: "You buy " + shares + " shares at $" + p + ", targeting $" + t + " (" + ul + "% upside), with an exit at $" + x + ". If the exit is hit, how much do you lose?",
        a: [right, "($" + p + " − $" + x + ") × " + shares + " = $" + R.count(loss) + "."],
        d: R.uniq(right, [["$" + R.count((t - p) * shares), "That's the gain at the target."], ["$" + R.count(x * shares), "That's what the shares are still worth."], ["$" + (p - x), "That's per share; multiply by " + shares + "."]]).slice(0, 3) };
    }),
    mc("5.12-24", 2, [
      { q: "A skeptical client asks: \"Why hasn't everyone already bought it?\" The strongest answer?", a: ["\"The consensus models 3% growth from the old stores; the new stores' numbers come out in March.\"", "A specific gap, and a catalyst."],
        d: [["\"Because it's a great company.\"", "The market already knows that."], ["\"Everyone will soon.\"", "No reason or evidence."]] }]),
    tf("5.12-25", 2, [
      ["A catalyst with no date (\"someday the market will notice\") is weak.", true, "A dated event answers \"why now?\""],
      ["Any catalyst works, even one with no timing.", false, "Timing matters."]]),
    gen("5.12-26", 2, function (R) {
      var p = R.pick([50, 60, 100, 120]), t = Math.round(p * R.pick([0.7, 0.75, 0.8])), g = d1((p - t) / p * 100), right = "About " + g + "%";
      return { q: "You pitch selling (shorting) a $" + p + " stock with a target of $" + t + ". If you're right, roughly what does the short gain?",
        a: [right, "A short gains as the price falls: ($" + p + " − $" + t + ") ÷ $" + p + " ≈ " + g + "%."],
        d: R.uniq(right, [["About " + d1((p / t - 1) * 100) + "%", "Measure from the $" + p + " you sold at."], ["Nothing: you only make money when prices rise", "Shorts profit from falls."], ["About " + g + "% loss", "A fall helps a short."]]).slice(0, 3) };
    }),
    mc("5.12-27", 2, [
      { q: "Which is the best \"what would prove me wrong\"?", a: ["\"If new-store sales grow less than 5% in March, my thesis is broken and I'd sell.\"", "Specific and testable."],
        d: [["\"If things go badly.\"", "Too vague to act on."], ["\"Nothing could prove me wrong.\"", "Every view can be wrong."]] }]),
    tf("5.12-28", 2, [
      ["A pitch can be a sell idea as well as a buy.", true, "Shorts are pitched too."],
      ["Pitches are only ever for buying.", false, "Sell ideas are pitched too."]]),
    mc("5.12-29", 2, [
      { q: "What should come first in a 90-second pitch?", a: ["The idea in one line: buy or sell, which stock", "Lead with the conclusion."],
        d: [["The company's founding story", "Background wastes time."], ["A list of every risk", "Risks come later."]] }]),
    tf("5.12-30", 2, [
      ["A strong view versus the consensus is specific and backed by evidence.", true, "\"I expect 8% versus 3%, because of the new stores.\""],
      ["\"I just think it'll go up\" is a strong view versus the consensus.", false, "It has no specifics or evidence."]]),
    mc("5.12-31", 2, [
      { q: "Which catalyst is most useful?", a: ["A results report on a known date that will show whether the new stores are working", "Dated and relevant."],
        d: [["\"Investors will eventually notice\"", "No date."], ["A holiday unrelated to the business", "Not relevant."]] }]),
    tf("5.12-32", 2, [
      ["A pitch resting only on a low P/E is weak, since cheap stocks can be value traps and the signal has faded (lessons 5.7 and 5.11).", true, "Needs a view on the business."],
      ["A low P/E alone makes a complete pitch.", false, "Cheap can be cheap for a reason."]]),
    mc("5.12-33", 2, [
      { q: "Which risk statement is best?", a: ["\"If coffee costs rise 20%, margins fall about 2 points; that would cut my value to about $52.\"", "Specific, with its effect."],
        d: [["\"There are some risks.\"", "Too vague."], ["\"No real risks.\"", "Every stock has risks."]] }]),
    mc("5.12-34", 2, [
      { q: "What extra risk does a sell (short) pitch carry?", a: ["The price can rise without limit, and a crowded short can be squeezed", "Losses on a short have no ceiling."],
        d: [["None: shorts are safer than buys", "They carry extra risks."], ["The most you can lose is the price you sold at", "A rising price has no limit."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.12-40", 3, function (R) {
      var p = 100, ua = R.pick([20, 30]), da = R.pick([10, 15]), ub = R.pick([40, 50]), db = R.pick([25, 30]), ra = d1(ua / da), rb = d1(ub / db), a = ra > rb;
      if (ra === rb) { db = 35; rb = d1(ub / db); a = ra > rb; }
      var right = a ? "A: about " + ra + " to 1 versus " + rb + " to 1" : "B: about " + rb + " to 1 versus " + ra + " to 1";
      return { q: "Two pitches on $100 stocks. A: target $" + (p + ua) + ", exit $" + (p - da) + ". B: target $" + (p + ub) + ", exit $" + (p - db) + ". Which has the better reward-to-risk?",
        a: [right, "A: " + ua + " ÷ " + da + "; B: " + ub + " ÷ " + db + "."],
        d: [[a ? "B: its target is higher" : "A: its exit is closer", "Compare upside ÷ downside."], ["They're the same", "Compute both ratios."]] };
    }),
    tf("5.12-41", 3, [
      ["U.S. rules require a research price target to explain its valuation method and risks, and a good pitch does the same.", true, "FINRA Rule 2241(c)(1)(B)."],
      ["Research price targets need no explanation under U.S. rules.", false, "The method and risks must be explained."]]),
    sc("5.12-42", 3, [
      { s: "A pitch: \"Buy XYZ. It's the best brand in the industry, analysts love it (15 Buys, no Sells), and the stock has doubled this year. Target $100.\" The stock is at $90.",
        p: [{ q: "What's the biggest gap?", a: ["No view versus what's priced in, no catalyst, no valuation method and no risks", "It's enthusiasm, not a case."], d: [["Nothing: 15 Buys settle it", "Ratings lean to Buy and may be priced in (lesson 5.10)."], ["The target is too round", "Roundness isn't the issue."]] },
            { q: "Which addition helps most?", a: ["\"The consensus expects 10% growth; contracts signed this quarter point to 20%, reported in May. At 25 times my $4.40, it's worth $110. Risk: one big customer. I'm wrong if the May contracts disappoint.\"", "All six parts."], d: [["\"Everyone I know uses it.\"", "Anecdote."], ["\"It will keep doubling.\"", "Past moves aren't a case."]] }] }]),
    mc("5.12-43", 3, [
      { q: "Which is the most credible edge for a student's pitch?", a: ["Careful analysis of public information others may be weighting wrongly, such as new-store results", "Analysis, not secrets."],
        d: [["A tip from an employee about unreleased results", "That could be illegal insider trading."], ["A feeling the stock is due to rise", "No evidence."]] }]),
    tf("5.12-44", 3, [
      ["If the catalyst passes and the thesis isn't confirmed, a disciplined investor revisits or exits the idea.", true, "The test came; respect the result."],
      ["Once you've pitched an idea, you should hold it whatever happens.", false, "Respect your exit."]]),
    gen("5.12-45", 3, function (R) {
      var e = R.pick([2.5, 3, 4]), mult = R.pick([15, 18, 20]), mine = R.pick([10, 15, 20]), my = e * (1 + mine / 100), tv = mult * my, cons = mult * e,
        p = Math.round(tv * R.pick([0.75, 0.8, 0.85]));
      function ud(x) { x = d1(x); return x >= 0 ? "about " + x + "% upside" : "about " + (-x) + "% downside"; }
      var right = c2(R, tv) + ": " + ud((tv / p - 1) * 100);
      return { q: "The consensus expects " + c2(R, e) + " of earnings a share next year; you expect " + mine + "% more. Peers trade at " + mult + " times earnings. The stock is at $" + p + ". What's your target, and the upside?",
        a: [right, c2(R, e) + " × " + (1 + mine / 100) + " = " + c2(R, my) + "; × " + mult + " = " + c2(R, tv) + "; ÷ $" + p + " − 1."],
        d: R.uniq(right, [[c2(R, cons) + ": " + ud((cons / p - 1) * 100), "That uses the consensus estimate, not yours."],
          [c2(R, tv) + ": " + ud((1 - p / tv) * 100), "Divide by today's price, $" + p + "."],
          [c2(R, tv * (1 + mine / 100)) + ": " + ud((tv * (1 + mine / 100) / p - 1) * 100), "Your " + mine + "% is counted twice."]]).slice(0, 3) };
    }),
    tf("5.12-46", 3, [
      ["A pitch is strongest when it says what the price assumes and why you expect something different (lesson 5.8).", true, "The core of a variant view."],
      ["What the price assumes doesn't matter in a pitch.", false, "It's the heart of it."]]),
    mc("5.12-47", 3, [
      { q: "A client asks: \"What's your downside?\" The best answer?", a: ["\"In my bear case it's worth $40, about 17% below today; I'd exit at $42 if March disappoints.\"", "A number, a case and an exit."],
        d: [["\"There isn't one.\"", "Every stock has one."], ["\"Don't worry about it.\"", "Dodges the question."]] }]),
    tf("5.12-48", 3, [
      ["Confidence isn't evidence: a pitch should be judged on its checkable reasons, not how sure the speaker sounds.", true, "Check the case."],
      ["The more confident the pitch, the more likely it's right.", false, "Confidence isn't evidence."]]),
    mc("5.12-49", 3, [
      { q: "A pitch's main reason is \"analysts rate it Buy and the target is 30% higher.\" The problem?", a: ["It borrows a view that's likely priced in, with conflicts it hasn't checked (lesson 5.10)", "Not an independent case."],
        d: [["None: analysts are always right", "Ratings lean to Buy."], ["Analysts aren't allowed to set targets", "They are."]] }]),
    tf("5.12-50", 3, [
      ["A good pitch states its time frame, so the listener knows when to judge it.", true, "Usually tied to the catalyst."],
      ["Time frames don't matter in a pitch.", false, "They set when to judge it."]]),
    mc("5.12-51", 3, [
      { q: "Which pitch is strongest?", a: ["\"Sell ABC: the price assumes 15% growth, but its biggest customer is leaving, which shows in the July report. At 12 times my $2, it's worth $24 versus $32. Risk: a takeover. I'm wrong if July revenue holds up.\"", "All six parts, specific."],
        d: [["\"Buy DEF: it's a famous brand and everyone loves it.\"", "An opinion."], ["\"Buy GHI: it's down 40%, so it must bounce.\"", "Past moves aren't a case."]] }])
  ]);
})(window.P0Bank);
