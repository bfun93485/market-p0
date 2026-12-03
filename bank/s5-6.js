/* Question bank, skill 5.6: A DCF model in plain words (D44, D61). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   DCF: forecast free cash flow, add a terminal value (next year's cash ÷ (cost of capital − growth)), discount everything to today,
   subtract net debt, divide by shares. Lesson numbers: FCF $10, 8%: g 2% → ≈ $167, g 3% → $200 (+20%); 9% and 2% → ≈ $143.
   Vending machine: $1,000 a year for 10 years at 8% ≈ $6,710. FINRA Rule 2241(c)(1)(B): price targets must explain the
   valuation method and risks. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function m(R, x) { return R.money(Math.round(x), 0); }
  function ann(r, n) { return (1 - Math.pow(1 + r, -n)) / r; }
  B.add("5.6", [
    // ---------- Level 1: Foundation ----------
    gen("5.6-01", 1, function (R) {
      var f = R.pick([5, 8, 10, 12, 20]), r = R.pick([7, 8, 9, 10]), g = R.pick([1, 2, 3]), v = f / ((r - g) / 100), right = c2(R, v);
      return { q: "Free cash flow next year is " + m(R, f) + ", growing " + g + "% a year forever. The cost of capital is " + r + "%. What's the business worth?",
        a: [right, m(R, f) + " ÷ (" + r + "% − " + g + "%) = " + right + "."],
        d: R.uniq(right, [[c2(R, f / (r / 100)), "Subtract growth from the cost of capital first."], [c2(R, f / ((r + g) / 100)), "Subtract growth; don't add it."], [c2(R, f * (r - g)), "Divide by the gap as a decimal."]]).slice(0, 3) };
    }),
    tf("5.6-02", 1, [
      ["A DCF values a business by discounting the cash it's expected to produce back to today.", true, "Discounted cash flow."],
      ["A DCF values a business by its share price last year.", false, "It's built from future cash."]]),
    gen("5.6-03", 1, function (R) {
      var c = R.pick([100, 500, 1000]), n = R.pick([3, 5, 10]), r = R.pick([5, 8, 10]), v = c * ann(r / 100, n), right = m(R, v);
      return { q: "A machine pays out " + m(R, c) + " at the end of each year for " + n + " years, then nothing. At " + r + "% a year, what's it worth today?",
        a: [right, "Each payment discounted back and added up ≈ " + right + "."],
        d: R.uniq(right, [[m(R, c * n), "Each payment needs discounting."], [m(R, c * n / Math.pow(1 + r / 100, n)), "Earlier payments are discounted less than the last one."], [m(R, c / (r / 100)), "That assumes it pays forever."]]).slice(0, 3) };
    }),
    tf("5.6-04", 1, [
      ["The terminal value in a DCF covers all the cash flows after the forecast years.", true, "Often with the growth formula."],
      ["The terminal value is the cash the company holds on its last day.", false, "It's the value of the years after the forecast."]]),
    mc("5.6-05", 1, [
      { q: "What's the first step of a DCF?", a: ["Forecast the free cash flow the business will produce", "Then add a terminal value and discount."],
        d: [["Look up the share price", "That's what you compare the result with."], ["Count the employees", "Not a DCF step."]] }]),
    tf("5.6-06", 1, [
      ["Small changes in long-run growth or the cost of capital can move a DCF value a lot.", true, "A point can shift it by a fifth."],
      ["A DCF is so precise that its inputs barely matter.", false, "Inputs matter enormously."]]),
    gen("5.6-07", 1, function (R) {
      var ev = R.pick([500, 800, 1000, 1200]), nd = R.pick([100, 200, 300]), sh = R.pick([10, 20, 25, 50]), right = c2(R, (ev - nd) / sh);
      return { q: "A DCF values a company's whole business at $" + R.count(ev) + " million. It has $" + nd + " million of net debt and " + sh + " million shares. Value per share?",
        a: [right, "($" + R.count(ev) + "m − $" + nd + "m) ÷ " + sh + "m = " + right + "."],
        d: R.uniq(right, [[c2(R, ev / sh), "Subtract net debt first: lenders come before owners."], [c2(R, (ev + nd) / sh), "Subtract net debt; don't add it."], [c2(R, ev - nd), "Divide by the number of shares."]]).slice(0, 3) };
    }),
    mc("5.6-08", 1, [
      { q: "An analyst's DCF says a stock is worth exactly $83.41, so they call it the true value. What's the problem?", a: ["A DCF is only as good as its assumptions; small changes to growth or the discount rate can move it a lot", "Treat it as a range, not a precise answer."],
        d: [["None: a DCF gives the true value", "It depends heavily on guesses."], ["DCFs only work for banks", "They're used widely; the issue is how sensitive they are."]] }]),
    tf("5.6-09", 1, [
      ["A DCF discounts at the cost of capital, the return investors require.", true, "Lesson 5.2."],
      ["A DCF discounts at the company's profit margin.", false, "It uses the cost of capital."]]),
    mc("5.6-10", 1, [
      { q: "Free cash flow $10 next year, cost of capital 8%. Growth 2% gives about $167. Growth 3% gives…", a: ["$200", "$10 ÷ 5%: 20% more."],
        d: [["About $169", "One point of growth moves it far more."], ["About $143", "That's a 9% cost of capital."]] }]),
    tf("5.6-11", 1, [
      ["The terminal value formula needs the cost of capital to be higher than long-run growth.", true, "Otherwise it breaks."],
      ["The terminal value works fine when long-run growth exceeds the cost of capital.", false, "It breaks."]]),
    gen("5.6-12", 1, function (R) {
      var f = 10, r = R.pick([8, 9, 10]), g1 = R.pick([1, 2, 3]), g2 = g1 + 1, v1 = f / ((r - g1) / 100), v2 = f / ((r - g2) / 100), ch = Math.round((v2 / v1 - 1) * 100), right = "Up about " + ch + "%";
      return { q: "Free cash flow next year is $10 and the cost of capital " + r + "%. Long-run growth is raised from " + g1 + "% to " + g2 + "%. How does the value change?",
        a: [right, "From " + c2(R, v1) + " to " + c2(R, v2) + "."],
        d: R.uniq(right, [["Up about 1%", "The gap (r − g) shrinks by much more than 1%."], ["Down about " + ch + "%", "Higher growth raises the value."], ["No change", "Growth changed."]]).slice(0, 3) };
    }),
    tf("5.6-13", 1, [
      ["Analysts often show bull, base and bear cases because a DCF is so sensitive to its assumptions.", true, "A range is more honest."],
      ["Analysts show three cases because each uses a different company.", false, "Same company, different assumptions."]]),
    mc("5.6-14", 1, [
      { q: "A vending machine pays $1,000 a year for 10 years. At 8% a year, it's worth about…", a: ["$6,710", "Each $1,000 discounted and added."],
        d: [["$10,000", "Discount each payment."], ["$12,500", "That's as if it paid forever."]] }]),
    tf("5.6-15", 1, [
      ["U.S. rules require a research price target to explain its valuation method and its risks.", true, "FINRA Rule 2241."],
      ["Research price targets never need any explanation.", false, "FINRA Rule 2241 requires one."]]),
    mc("5.6-16", 1, [
      { q: "What is a DCF most useful for?", a: ["Seeing what you'd have to believe for a price to make sense", "Test assumptions."],
        d: [["Finding the one true value", "It rests on guesses."], ["Predicting tomorrow's price", "Not what it does."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.6-20", 2, function (R) {
      var f = R.pick([10, 20]), r = R.pick([8, 10]), g = R.pick([2, 3]), f2 = f * R.pick([1.1, 1.2]), tv = f2 * (1 + g / 100) / ((r - g) / 100), d1 = 1 + r / 100;
      var pv = f / d1 + f2 / (d1 * d1) + tv / (d1 * d1), right = m(R, pv);
      return { q: "Free cash flow is " + m(R, f) + " in year 1 and " + R.money(R.cents(f2)) + " in year 2, then grows " + g + "% a year forever. Cost of capital " + r + "%. Value today? (Terminal value at year 2 = " + R.money(R.cents(f2)) + " × " + (1 + g / 100) + " ÷ (" + r + "% − " + g + "%) = " + m(R, tv) + ".)",
        a: [right, "Discount year 1, year 2 and the terminal value: " + m(R, f / d1) + " + " + m(R, f2 / (d1 * d1)) + " + " + m(R, tv / (d1 * d1)) + "."],
        d: R.uniq(right, [[m(R, f + f2 + tv), "Discount each piece back to today."], [m(R, f / d1 + f2 / (d1 * d1)), "Add the terminal value too."], [m(R, tv), "That's the terminal value alone, undiscounted."]]).slice(0, 3) };
    }),
    tf("5.6-21", 2, [
      ["In many DCFs, the terminal value is more than half of the total value.", true, "So long-run assumptions dominate."],
      ["The terminal value is usually a tiny slice of a DCF.", false, "It's often most of it."]]),
    gen("5.6-22", 2, function (R) {
      var f = R.pick([10, 20]), r = R.pick([8, 9, 10]), g = 2, n = 5, pvF = f * ann(r / 100, n), tv = f * 1.02 / ((r - g) / 100), pvT = tv / Math.pow(1 + r / 100, n), sh = Math.round(pvT / (pvF + pvT) * 100), right = "About " + sh + "%";
      return { q: "A DCF has " + m(R, f) + " of free cash flow a year for 5 years, then grows 2% forever. Cost of capital " + r + "%. What share of the value comes from the terminal value?",
        a: [right, "Forecast years ≈ " + m(R, pvF) + "; terminal value today ≈ " + m(R, pvT) + "."],
        d: R.uniq(right, [["About " + (100 - sh) + "%", "That's the forecast years' share."], ["About 10%", "The years after the forecast usually dominate."], ["Exactly 50%", "Compute both pieces."]]).slice(0, 3) };
    }),
    sc("5.6-23", 2, [
      { s: "Free cash flow next year: $4 a share. Cost of capital 10%. Long-run growth 2%.",
        p: [{ q: "Value per share?", a: ["$50", "$4 ÷ 8%."], d: [["$40", "That's $4 ÷ 10%."], ["$200", "That divides by growth alone."]] },
            { q: "A colleague uses an 11% cost of capital instead. Value?", a: ["About $44", "$4 ÷ 9%."], d: [["$50", "The rate changed."], ["About $49", "It falls far more."]] },
            { q: "The stock trades at $47. What's the honest summary?", a: ["It looks fair to cheap, depending on the cost of capital you believe", "$47 sits between $44 and $50."], d: [["It's definitely about 6% undervalued", "That ignores the range."], ["The DCF proves it's overvalued", "Not at these inputs."]] }] }]),
    gen("5.6-24", 2, function (R) {
      var p = R.pick([100, 125, 150, 200, 250]), f = R.pick([5, 6, 8]), r = R.pick([8, 9, 10]), y = f / p * 100, g = r - y, right = (Math.round(g * 10) / 10) + "% a year";
      return { q: "A stock trades at " + m(R, p) + ". Free cash flow per share next year is " + m(R, f) + " and the cost of capital is " + r + "%. What long-run growth is the price assuming?",
        a: [right, r + "% − (" + m(R, f) + " ÷ " + m(R, p) + " = " + (Math.round(y * 10) / 10) + "%) = " + right + "."],
        d: R.uniq(right, [[(Math.round(y * 10) / 10) + "% a year", "That's the cash yield."], [(Math.round((r + y) * 10) / 10) + "% a year", "Subtract the yield from the cost of capital."], [r + "% a year", "Subtract the yield."]]).slice(0, 3) };
    }),
    mc("5.6-25", 2, [
      { q: "A DCF says a stock is worth $120 and it trades at $100. What's the best next question?", a: ["What growth and discount rate drive the $120, and are they realistic?", "Test the assumptions."],
        d: [["How fast can I buy it?", "Check the assumptions first."], ["Is $120 the true value?", "No model gives that."]] }]),
    tf("5.6-26", 2, [
      ["A DCF uses free cash flow, not net income, because it values the cash the business can actually hand out.", true, "Lesson 2.9."],
      ["A DCF is built on revenue alone.", false, "It uses free cash flow."]]),
    gen("5.6-27", 2, function (R) {
      var bull, base, bear, pb, pr, ev, avg;
      do {
        bull = R.pick([150, 160, 180]); base = R.pick([110, 120, 125]); bear = R.pick([60, 70, 80]); pb = R.pick([25, 20]); pr = 100 - 2 * pb;
        ev = (bull * pb + base * pr + bear * pb) / 100; avg = (bull + base + bear) / 3;
      } while (Math.abs(ev - base) < 1 || Math.abs(avg - base) < 1 || Math.abs(avg - ev) < 1);
      var right = m(R, ev);
      return { q: "An analyst's DCF gives a bull case of " + m(R, bull) + " (" + pb + "% likely), a base case of " + m(R, base) + " (" + pr + "%) and a bear case of " + m(R, bear) + " (" + pb + "%). Probability-weighted value?",
        a: [right, pb / 100 + " × " + bull + " + " + pr / 100 + " × " + base + " + " + pb / 100 + " × " + bear + " = " + right + "."],
        d: R.uniq(right, [[m(R, base), "Weight in the bull and bear cases too."], [m(R, avg), "Weight by probability, not equally."], [m(R, bull), "That's the best case only."]]).slice(0, 3) };
    }),
    tf("5.6-28", 2, [
      ["Discounting at a higher cost of capital lowers a DCF value, all else equal.", true, "Lesson 5.2."],
      ["A higher cost of capital raises a DCF value.", false, "It lowers it."]]),
    mc("5.6-29", 2, [
      { q: "Why subtract net debt before dividing a DCF value by the number of shares?", a: ["Lenders are paid before shareholders, so their claim comes off first", "Equity is what's left."],
        d: [["Debt makes the company more valuable", "It's a claim on the value."], ["Net debt is always zero", "Not usually."]] }]),
    tf("5.6-30", 2, [
      ["Two careful analysts can get very different DCF values for the same company.", true, "Different but reasonable assumptions."],
      ["If two DCFs differ, one analyst must have made an arithmetic error.", false, "Assumptions differ."]]),
    gen("5.6-31", 2, function (R) {
      var f = 10, g = 2, r1 = R.pick([7, 8, 9]), r2 = r1 + 1, v1 = f / ((r1 - g) / 100), v2 = f / ((r2 - g) / 100), ch = Math.round((1 - v2 / v1) * 100), right = "Down about " + ch + "%";
      return { q: "Free cash flow next year is $10, long-run growth 2%. The cost of capital rises from " + r1 + "% to " + r2 + "%. How does the DCF value change?",
        a: [right, "From " + c2(R, v1) + " to " + c2(R, v2) + "."],
        d: R.uniq(right, [["Down about 1%", "The gap (r − g) grows by far more than 1%."], ["Up about " + ch + "%", "A higher rate lowers the value."], ["No change", "The rate changed."]]).slice(0, 3) };
    }),
    mc("5.6-32", 2, [
      { q: "Which input usually matters most in a long-lived company's DCF?", a: ["Long-run growth and the cost of capital, which drive the terminal value", "The terminal value dominates."],
        d: [["Next quarter's revenue", "One quarter is a sliver of the value."], ["The CEO's age", "Not an input."]] }]),
    tf("5.6-33", 2, [
      ["A DCF can be turned around: given today's price, you can work out what growth the market is assuming.", true, "Implied growth."],
      ["A DCF can only go one way, from inputs to a value.", false, "You can back out implied inputs."]]),
    mc("5.6-34", 2, [
      { q: "An analyst's DCF assumes 15% growth forever. What's the problem?", a: ["No company can outgrow the whole economy forever", "Long-run growth should be modest."],
        d: [["15% is too low", "It's far too high for forever."], ["Nothing: any growth works", "It also breaks if growth exceeds the rate."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.6-40", 3, function (R) {
      var v = R.pick([90, 110, 120, 130, 150]), p = R.pick([100, 80, 125]), up = Math.round((v / p - 1) * 100), right = (up >= 0 ? "+" : "−") + Math.abs(up) + "%";
      return { q: "A DCF price target is " + m(R, v) + "; the stock trades at " + m(R, p) + ". What's the implied upside (or downside)?",
        a: [right, m(R, v) + " ÷ " + m(R, p) + " − 1 = " + right + "."],
        d: R.uniq(right, [[(up >= 0 ? "−" : "+") + Math.abs(up) + "%", "Check the direction: target versus price."], [(Math.round((1 - p / v) * 100) >= 0 ? "+" : "−") + Math.abs(Math.round((1 - p / v) * 100)) + "%", "Divide by today's price, not the target."], ["+" + Math.abs(v - p) + "%", "Divide the gap by the price."]]).slice(0, 3) };
    }),
    tf("5.6-41", 3, [
      ["A DCF that relies on a high terminal growth rate is mostly a bet on the distant future.", true, "So scrutinise it."],
      ["Terminal assumptions barely affect a DCF.", false, "They often dominate."]]),
    sc("5.6-42", 3, [
      { s: "A sales trader's note: \"Our DCF target is $140 (base case: 9% WACC, 3% terminal growth). Bear case $95, bull case $190. Stock at $120.\"",
        p: [{ q: "What does the wide bull-to-bear range tell you?", a: ["The value is very sensitive to assumptions", "Treat the target as a range."], d: [["The analyst is careless", "It's normal for DCFs."], ["The stock will hit $190", "That's the best case."]] },
            { q: "Base-case upside?", a: ["About 17%", "$140 ÷ $120 − 1."], d: [["About 14%", "Divide the gap by today's price, $120."], ["$20", "Express it as a percentage."]] },
            { q: "What must the note include under U.S. rules?", a: ["Its valuation method and the risks to the target", "FINRA Rule 2241."], d: [["A guarantee", "Never."], ["Nothing beyond the number", "Method and risks are required."]] }] }]),
    mc("5.6-43", 3, [
      { q: "A DCF's terminal growth is set equal to its cost of capital. What happens?", a: ["The terminal value becomes infinite: the model breaks", "Need cost of capital above growth."],
        d: [["The terminal value is zero", "It blows up."], ["Nothing unusual", "It breaks."]] }]),
    tf("5.6-44", 3, [
      ["Market-implied DCFs flip the question: what growth or margins does today's price require?", true, "Expectations, not a target."],
      ["A DCF can't say anything about what the market expects.", false, "It can, when run backwards."]]),
    gen("5.6-45", 3, function (R) {
      var f = 10, vb = f / 0.06, dr = R.pick([1, -1]), dg = R.pick([1, -1]), r = 8 + dr, g = 2 + dg, v = f / ((r - g) / 100), right = c2(R, v);
      return { q: "Base DCF: $10 of free cash flow next year, 8% cost of capital, 2% growth = " + c2(R, vb) + ". The cost of capital " + (dr > 0 ? "rises" : "falls") + " to " + r + "% and growth " + (dg > 0 ? "rises" : "falls") + " to " + g + "%. New value?",
        a: [right, "$10 ÷ (" + r + "% − " + g + "%) = " + right + (dr === dg ? ": the gap is unchanged, so the moves cancel." : ".")],
        d: R.uniq(right, [[c2(R, vb), "The gap (r − g) changed."], [c2(R, f / ((r - 2) / 100)), "Change growth too."], [c2(R, f / ((8 - g) / 100)), "Change the cost of capital too."]]).slice(0, 3) };
    }),
    tf("5.6-46", 3, [
      ["A DCF and a peer-multiple valuation can disagree, and the gap is worth investigating.", true, "Lesson 5.7."],
      ["A DCF and comps always give the same value.", false, "They often differ."]]),
    mc("5.6-47", 3, [
      { q: "Why do desks often say a DCF shows \"what's priced in\"?", a: ["Run backwards from the price, it reveals the growth and returns the market assumes", "Expectations."],
        d: [["It shows the trading volume", "Not what it does."], ["It predicts tomorrow's price", "It doesn't."]] }]),
    tf("5.6-48", 3, [
      ["Using last year's unusually high free cash flow as the base of a DCF can overstate the value.", true, "Normalise first."],
      ["The best DCF base is always the single best year on record.", false, "That overstates it."]]),
    mc("5.6-49", 3, [
      { q: "An analyst adds 1 point to long-run growth and 1 point to the cost of capital at the same time. What happens to a simple growing-perpetuity value?", a: ["Roughly nothing: the gap (r − g) is unchanged", "The two moves cancel."],
        d: [["It doubles", "The gap is the same."], ["It halves", "The gap is the same."]] }]),
    tf("5.6-50", 3, [
      ["A DCF needs the forecast cash to be consistent with growth: faster growth usually needs more reinvestment, which lowers free cash flow.", true, "Lesson 5.4: growth isn't free."],
      ["You can raise growth in a DCF without changing reinvestment or cash flow.", false, "Growth needs reinvestment."]]),
    mc("5.6-51", 3, [
      { q: "Which line best describes a DCF to a client?", a: ["\"It's a disciplined way to say what you'd have to believe about future cash for the price to make sense.\"", "Honest and useful."],
        d: [["\"It tells us exactly what the stock is worth.\"", "Overclaims."], ["\"It's guesswork with no value.\"", "It disciplines the guesses."]] }])
  ]);
})(window.P0Bank);
