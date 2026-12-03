/* Question bank, skill 4.7: Unit economics (D44, D59). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Practitioner conventions: monthly contribution = monthly revenue per customer × gross margin; average customer life ≈
   1 ÷ monthly churn; lifetime value (LTV) ≈ monthly contribution ÷ monthly churn; CAC payback (months) = CAC ÷ monthly
   contribution. "LTV at least ~3× CAC" is a common rule of thumb, not a law. Streaming example: $15 × 40% = $6; churn 3% →
   ~33 months, LTV ≈ $200; CAC $60 → LTV/CAC ≈ 3.3, payback 10 months. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function c2(R, x) { return R.money(x, 2); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("4.7", [
    // ---------- Level 1: Foundation ----------
    gen("4.7-01", 1, function (R) {
      var p = R.pick([10, 12, 15, 20, 25, 30, 40, 50]), gm = R.pick([20, 25, 40, 50, 60, 80]), c = p * gm / 100, right = c2(R, c);
      return { q: "A customer pays $" + p + " a month and the gross margin is " + gm + "%. What's the monthly contribution?",
        a: [right, "$" + p + " × " + gm + "% = " + right + "."],
        d: R.uniq(right, [[c2(R, p), "That's the price; apply the margin."], [c2(R, p - c), "That's the cost of serving them."], [c2(R, p / (gm / 100)), "Multiply by the margin, don't divide."]]).slice(0, 3) };
    }),
    tf("4.7-02", 1, [
      ["Churn is the share of customers who leave each period.", true, "Like 3% a month."],
      ["Churn is the number of new customers each month.", false, "It's the share who leave."]]),
    gen("4.7-03", 1, function (R) {
      var ch = R.pick([1, 2, 2.5, 4, 5, 10]), life = 100 / ch, right = k(life) + " months";
      return { q: "Monthly churn is " + ch + "%. About how long does a typical customer stay?",
        a: [right, "1 ÷ " + (ch / 100) + " ≈ " + right + "."],
        d: R.uniq(right, [[ch + " months", "That's the churn rate as a number."], [(100 - ch) + " months", "Divide 1 by the churn rate."], [k(life * 2) + " months", "Recompute: 1 ÷ churn."]]).slice(0, 3) };
    }),
    tf("4.7-04", 1, [
      ["Customer acquisition cost (CAC) is what it costs to win one new customer.", true, "Mostly sales and marketing."],
      ["CAC is what a customer pays each month.", false, "That's the price."]]),
    gen("4.7-05", 1, function (R) {
      var c = R.pick([4, 5, 6, 8, 10, 12, 15]), ch = R.pick([2, 3, 4, 5]), ltv = c / (ch / 100), right = m(R, ltv);
      return { q: "Monthly contribution is $" + c + " and monthly churn is " + ch + "%. About what's the lifetime value?",
        a: [right, "$" + c + " ÷ " + (ch / 100) + " ≈ " + right + "."],
        d: R.uniq(right, [[m(R, c * ch), "Divide by the churn rate, don't multiply."], [m(R, c), "That's one month."], [m(R, c * 12), "That's one year; customers stay longer."]]).slice(0, 3) };
    }),
    tf("4.7-06", 1, [
      ["If each new customer costs more to win than they bring in, growing faster makes losses bigger.", true, "More customers, more losses."],
      ["More customers always means more profit.", false, "Not if each one loses money."]]),
    mc("4.7-07", 1, [
      { q: "What is customer lifetime value (LTV)?", a: ["The total profit a typical customer brings in before leaving", "Roughly monthly contribution ÷ churn."],
        d: [["What a customer pays in their first month", "That's one month."], ["The cost of winning a customer", "That's CAC."]] }]),
    tf("4.7-08", 1, [
      ["Higher churn lowers lifetime value.", true, "Customers leave sooner."],
      ["Higher churn raises lifetime value.", false, "It lowers it."]]),
    mc("4.7-09", 1, [
      { q: "A friend says: \"This app has 2 million users and adds thousands a day, so it must be profitable.\" What's missing?", a: ["Whether each customer brings in more than it costs to win them: lifetime value versus acquisition cost", "Customer counts alone don't show profit."],
        d: [["Nothing: more users always means more profit", "Not if each costs more than it brings in."], ["The app's share price", "The price doesn't show whether each customer is profitable."]] }]),
    tf("4.7-10", 1, [
      ["The payback period is how many months of contribution it takes to earn back the cost of winning a customer.", true, "CAC ÷ monthly contribution."],
      ["The payback period is how long a customer stays.", false, "That's customer life."]]),
    gen("4.7-11", 1, function (R) {
      var c = R.pick([4, 5, 6, 8, 10, 12, 20]), mo = R.pick([3, 4, 5, 6, 8, 10, 12, 18]), cac = c * mo, right = mo + " months";
      return { q: "Winning a customer costs $" + cac + " and each brings in $" + c + " of contribution a month. What's the payback period?",
        a: [right, "$" + cac + " ÷ $" + c + " = " + right + "."],
        d: R.uniq(right, [[R.count(cac * c) + " months", "Divide, don't multiply."], [c + " months", "Divide CAC by the monthly contribution."], [(mo * 2) + " months", "Recompute: CAC ÷ contribution."]]).slice(0, 3) };
    }),
    mc("4.7-12", 1, [
      { q: "A meal-kit company spends $120 to win each customer, who brings in $90 of profit before leaving. What happens if it doubles its marketing?", a: ["Losses grow: each new customer loses about $30", "Growth deepens losses when acquisition cost is above lifetime value."],
        d: [["Profits double", "Each customer costs more than they bring in."], ["It breaks even", "Each new customer adds a $30 loss."]] }]),
    tf("4.7-13", 1, [
      ["Unit economics looks at the profit and cost of a single customer.", true, "Then multiplies up."],
      ["Unit economics only looks at a company's total revenue.", false, "It looks at one customer."]]),
    mc("4.7-14", 1, [
      { q: "Which change raises lifetime value the most, all else equal?", a: ["Halving churn", "Customers stay twice as long."],
        d: [["Doubling advertising spend", "That raises CAC, not LTV."], ["Opening a new office", "That doesn't change LTV."]] }]),
    tf("4.7-15", 1, [
      ["A common rule of thumb is that LTV should be about three times CAC or more.", true, "A rough guide, not a law."],
      ["LTV should always be lower than CAC.", false, "Then each customer loses money."]]),
    mc("4.7-16", 1, [
      { q: "A streaming service: $15 a month, 40% gross margin, 3% monthly churn. About what's LTV?", a: ["$200", "$6 ÷ 0.03."],
        d: [["$15", "That's one month's price."], ["$450", "Apply the 40% margin first."]] }]),

    // ---------- Level 2: Applied ----------
    sc("4.7-20", 2, [
      { s: "A meal-kit company charges $60 a month at a 30% gross margin. Monthly churn is 10%. It spends $150 in ads to win each customer.",
        p: [{ q: "What's the monthly contribution per customer?", a: ["$18", "$60 × 30%."], d: [["$60", "Apply the margin."], ["$42", "That's the cost of serving them."]] },
            { q: "About what's the lifetime value?", a: ["$180", "$18 ÷ 0.10."], d: [["$1.80", "Divide by 0.10, not by 10."], ["$600", "Use the contribution, not the price."]] },
            { q: "How do LTV and CAC compare?", a: ["LTV $180 vs CAC $150: barely above, a thin cushion", "Well short of the 3× rule of thumb."], d: [["LTV is ten times CAC", "Recompute: 180 vs 150."], ["CAC is far above LTV", "LTV is a little above CAC."]] }] }]),
    gen("4.7-21", 2, function (R) {
      var c = R.pick([5, 6, 8, 10, 12]), ch = R.pick([2, 3, 4, 5]), ltv = c / (ch / 100), cac = R.pick([0.5, 1, 2, 3, 4]) * ltv / 3, ratio = ltv / cac, right = k(ratio) + "×";
      return { q: "Monthly contribution $" + c + "; monthly churn " + ch + "%; CAC " + m(R, cac) + ". What's LTV ÷ CAC?",
        a: [right, "LTV ≈ $" + c + " ÷ " + (ch / 100) + " = " + m(R, ltv) + "; ÷ " + m(R, cac) + " = " + right + "."],
        d: R.uniq(right, [[k(cac / ltv) + "×", "That's upside down."], [k(c / cac) + "×", "Use lifetime value, not one month."], [k(ratio * 2) + "×", "Recompute: LTV ÷ CAC."]]).slice(0, 3) };
    }),
    tf("4.7-22", 2, [
      ["Halving churn roughly doubles lifetime value.", true, "Customers stay twice as long."],
      ["Halving churn halves lifetime value.", false, "It roughly doubles it."]]),
    gen("4.7-23", 2, function (R) {
      var c = R.pick([5, 8, 10]), c1 = R.pick([1, 2, 3]), c2v = c1 * R.pick([2, 3]), l1 = c / (c1 / 100), l2 = c / (c2v / 100), right = m(R, l2);
      return { q: "Monthly contribution is $" + c + ". Churn rises from " + c1 + "% to " + c2v + "% a month. What's the new lifetime value?",
        a: [right, "$" + c + " ÷ " + (c2v / 100) + " ≈ " + right + ", down from " + m(R, l1) + "."],
        d: R.uniq(right, [[m(R, l1), "That's at the old churn."], [m(R, l1 * c2v / c1), "Higher churn lowers LTV."], [m(R, l2 / 2), "Recompute: contribution ÷ new churn."]]).slice(0, 3) };
    }),
    mc("4.7-24", 2, [
      { q: "A start-up's subscriber count triples, but its losses grow even faster. What's the likeliest explanation?", a: ["Each new subscriber costs more to win than they bring in", "Bad unit economics scale up."],
        d: [["Growth always causes losses at first, so it's fine", "Not if each customer loses money."], ["It has too few customers", "More customers made it worse."]] }]),
    tf("4.7-25", 2, [
      ["A short payback period means a company gets its acquisition spending back quickly, which lowers risk.", true, "Less cash tied up."],
      ["A long payback period is always better.", false, "Shorter is safer."]]),
    gen("4.7-26", 2, function (R) {
      var aWins = Math.random() < 0.5, W = { c: R.pick([8, 10, 12]), ch: R.pick([2, 3]), cac: R.pick([100, 120, 150]) }, L = { c: R.pick([8, 10, 12]), ch: R.pick([8, 10]), cac: R.pick([150, 200]) };
      var lw = W.c / (W.ch / 100), ll = L.c / (L.ch / 100), A = aWins ? W : L, Bc = aWins ? L : W, la = aWins ? lw : ll, lb = aWins ? ll : lw, right = aWins ? "Company A" : "Company B";
      return { q: "Company A: contribution $" + A.c + "/month, churn " + A.ch + "%, CAC $" + A.cac + ". Company B: contribution $" + Bc.c + "/month, churn " + Bc.ch + "%, CAC $" + Bc.cac + ". Which has better unit economics?",
        a: [right, "LTV ÷ CAC: A " + k(la / A.cac) + "×, B " + k(lb / Bc.cac) + "×."],
        d: [[aWins ? "Company B" : "Company A", "LTV ÷ CAC: A " + k(la / A.cac) + "×, B " + k(lb / Bc.cac) + "×."], ["The one with the higher monthly contribution", "Churn and CAC matter too."]] };
    }),
    mc("4.7-27", 2, [
      { q: "Why do investors watch churn closely in subscription businesses?", a: ["Small changes in churn make big changes in lifetime value", "LTV ≈ contribution ÷ churn."],
        d: [["Churn doesn't affect value", "It drives lifetime value."], ["Churn only matters for new companies", "It matters for all subscription businesses."]] }]),
    tf("4.7-28", 2, [
      ["Lifetime value should use contribution (after the cost of serving), not the full price.", true, "Revenue isn't profit."],
      ["Lifetime value should use the full price customers pay.", false, "Use contribution."]]),
    mc("4.7-29", 2, [
      { q: "A company cuts its advertising and CAC falls from $90 to $60, while LTV stays at $180. What happens to LTV ÷ CAC?", a: ["It rises from 2× to 3×", "$180 ÷ $60."],
        d: [["It falls", "Cheaper customers improve it."], ["It stays the same", "CAC changed."]] }]),
    tf("4.7-30", 2, [
      ["Selling more to existing customers, like upgrades, raises their lifetime value.", true, "More contribution per customer."],
      ["Upgrades for existing customers never change lifetime value.", false, "They raise it."]]),
    gen("4.7-31", 2, function (R) {
      var p = R.pick([10, 20, 30]), gm = R.pick([40, 50, 60]), ch = R.pick([2, 4, 5]), cac = R.pick([100, 150, 200, 300]), c = p * gm / 100, ltv = c / (ch / 100), diff = ltv - cac;
      var right = diff >= 0 ? "Each customer adds about " + m(R, diff) : "Each customer loses about " + m(R, -diff);
      return { q: "Price $" + p + "/month; gross margin " + gm + "%; churn " + ch + "% a month; CAC $" + cac + ". Roughly what's each new customer worth, after the cost of winning them?",
        a: [right, "LTV ≈ $" + c + " ÷ " + (ch / 100) + " = " + m(R, ltv) + "; minus CAC $" + cac + "."],
        d: R.uniq(right, [[diff >= 0 ? "Each customer loses about " + m(R, diff) : "Each customer adds about " + m(R, -diff), "Check the sign: LTV − CAC."], ["Each customer adds about " + m(R, p / (ch / 100) - cac), "Use contribution, not the full price."], ["Each customer adds about " + m(R, ltv), "Take off the cost of winning them."]]).slice(0, 3) };
    }),
    tf("4.7-32", 2, [
      ["Free trials and heavy discounts can make growth look strong while hurting unit economics.", true, "Check churn after the offer ends."],
      ["Discounts always improve unit economics.", false, "They often hurt them."]]),
    mc("4.7-33", 2, [
      { q: "Which is the strongest sign a subscription business has healthy unit economics?", a: ["LTV several times CAC, with a short payback and falling churn", "Every customer adds value."],
        d: [["The most subscribers in its industry", "Size isn't the same as profitability per customer."], ["The biggest ad budget", "That raises CAC."]] }]),
    sc("4.7-34", 2, [
      { s: "A food-delivery app pays $40 in promotions to win each user. A typical user orders twice a month, and the app keeps $3 of contribution per order. Monthly churn is 15%.",
        p: [{ q: "What's the monthly contribution per user?", a: ["$6", "2 orders × $3."], d: [["$3", "Users order twice a month."], ["$40", "That's the CAC."]] },
            { q: "About what's the lifetime value?", a: ["$40", "$6 ÷ 0.15."], d: [["$90", "Divide by the churn, don't multiply."], ["$6", "That's one month."]] },
            { q: "What does that mean?", a: ["Each user just about pays back the $40 to win them: no value created", "LTV ≈ CAC."], d: [["Each user is hugely profitable", "LTV only matches CAC."], ["Growth will create lots of value", "Not at LTV ≈ CAC."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("4.7-40", 3, function (R) {
      var c = R.pick([6, 8, 10]), ch = R.pick([2, 3, 4, 5]), cut = R.pick([1]), ltv1 = c / (ch / 100), ltv2 = c / ((ch - cut) / 100), right = "+" + k((ltv2 / ltv1 - 1) * 100) + "%";
      return { q: "Monthly contribution is $" + c + ". If churn falls from " + ch + "% to " + (ch - cut) + "% a month, by how much does lifetime value rise?",
        a: [right, "From " + m(R, ltv1) + " to " + m(R, ltv2) + "."],
        d: R.uniq(right, [["+1%", "A one-point drop in churn has a far bigger effect."], ["+" + k(cut / ch * 100) + "%", "LTV rises by more: divide by the new, lower churn."], ["−" + k((1 - ltv1 / ltv2) * 100) + "%", "Lower churn raises LTV."]]).slice(0, 3) };
    }),
    mc("4.7-41", 3, [
      { q: "Why do analysts study \"cohorts\": groups of customers who joined in the same month?", a: ["To see how each group's spending and churn develop over time", "It shows whether newer customers are as good as older ones."],
        d: [["To count total employees", "It's about customers."], ["To set the share price", "It's an analysis tool."]] }]),
    tf("4.7-42", 3, [
      ["If newer cohorts churn faster than older ones, the company may be running out of good customers to win.", true, "Later customers are often less loyal."],
      ["Newer cohorts always behave exactly like older ones.", false, "They often differ."]]),
    gen("4.7-43", 3, function (R) {
      var c = R.pick([8, 10, 12]), ch = R.pick([3, 4, 5]), ltv = c / (ch / 100), target = R.pick([3, 4]), maxCac = ltv / target, right = m(R, maxCac);
      return { q: "LTV is about " + m(R, ltv) + ". If the company wants LTV to be at least " + target + "× CAC, what's the most it should spend to win each customer?",
        a: [right, m(R, ltv) + " ÷ " + target + " = " + right + "."],
        d: R.uniq(right, [[m(R, ltv * target), "Divide, don't multiply."], [m(R, ltv), "That would leave no room: LTV = CAC."], [m(R, ltv - target), "Divide by " + target + "."]]).slice(0, 3) };
    }),
    tf("4.7-44", 3, [
      ["CAC often rises as a company grows, because the easiest customers are won first.", true, "Later customers cost more to reach."],
      ["CAC always falls as a company grows.", false, "It often rises."]]),
    sc("4.7-45", 3, [
      { s: "A software firm's new customers pay $1,000 a month at an 80% gross margin and churn 1% a month. Winning each costs $24,000 in sales effort.",
        p: [{ q: "What's the monthly contribution?", a: ["$800", "$1,000 × 80%."], d: [["$1,000", "Apply the margin."], ["$200", "That's the cost to serve."]] },
            { q: "What's the payback period?", a: ["30 months", "$24,000 ÷ $800."], d: [["24 months", "Use contribution, not the price."], ["10 months", "Recompute: 24,000 ÷ 800."]] },
            { q: "About what's LTV ÷ CAC?", a: ["3.3×", "LTV ≈ $800 ÷ 0.01 = $80,000; ÷ $24,000."], d: [["0.3×", "That's upside down."], ["33×", "Recompute: 80,000 ÷ 24,000."]] }] }]),
    tf("4.7-46", 3, [
      ["Lifetime value estimates are sensitive to churn assumptions, so small errors can make them misleading.", true, "Check the churn data."],
      ["Lifetime value is an exact number that never needs checking.", false, "It's an estimate."]]),
    mc("4.7-47", 3, [
      { q: "A company reports a great LTV ÷ CAC but defines CAC as only advertising, leaving out sales salaries. What should an analyst do?", a: ["Recompute CAC including all the costs of winning customers", "A narrow CAC flatters the ratio."],
        d: [["Accept it: companies define their own metrics", "Check the definition."], ["Ignore unit economics entirely", "Fix the measure instead."]] }]),
    tf("4.7-48", 3, [
      ["Net revenue retention above 100% means existing customers, as a group, spend more each year even after some leave.", true, "Upgrades outweigh churn."],
      ["Net revenue retention above 100% means no customers ever leave.", false, "Upgrades can outweigh some leaving."]]),
    mc("4.7-49", 3, [
      { q: "A pitch says: \"Users are growing 50% a year, so the business is a winner.\" What's the key question?", a: ["Does each user bring in more than they cost to win and serve?", "Unit economics first."],
        d: [["How many offices it has", "Irrelevant."], ["Nothing: growth proves it", "Growth can deepen losses."]] }]),
    tf("4.7-50", 3, [
      ["Raising prices can improve unit economics if churn doesn't rise much.", true, "Pricing power (lesson 4.2)."],
      ["Raising prices always ruins unit economics.", false, "Not if customers stay."]]),
    mc("4.7-51", 3, [
      { q: "Monthly churn of 3% sounds small. About what share of customers leave over a year?", a: ["About 30%", "0.97^12 ≈ 0.69, so about 31% leave."],
        d: [["About 3%", "That's one month."], ["About 36%, exactly 3% × 12", "Close, but it compounds to about 31%."]] }])
  ]);
})(window.P0Bank);
