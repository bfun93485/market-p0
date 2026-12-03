/* Question bank, skill 5.1: Money now vs money later (D44, D60). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Standard time value of money: FV = PV × (1 + r)^n; PV = FV ÷ (1 + r)^n; compounding earns returns on returns.
   Rule of 72: years to double ≈ 72 ÷ rate (%), an approximation. $100 at 5% for 15 years ≈ $208; $100 in 15 years is worth
   ≈ $48 today at 5%, ≈ $24 at 10%. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function m(R, x) { return R.money(Math.round(x), 0); }
  B.add("5.1", [
    // ---------- Level 1: Foundation ----------
    gen("5.1-01", 1, function (R) {
      var p = R.pick([100, 200, 500, 1000]), r = R.pick([2, 4, 5, 8, 10]), fv = p * (1 + r / 100), right = c2(R, fv);
      return { q: "You invest " + m(R, p) + " at " + r + "% a year. What do you have after one year?",
        a: [right, m(R, p) + " × " + (1 + r / 100) + " = " + right + "."],
        d: R.uniq(right, [[c2(R, p), "It earned " + r + "%."], [c2(R, p * (1 - r / 100)), "It grows; it doesn't shrink."], [c2(R, p * r / 100), "That's only the interest."]]).slice(0, 3) };
    }),
    tf("5.1-02", 1, [
      ["A dollar today is worth more than a dollar a year from now.", true, "It can be invested, and later money is less certain."],
      ["A dollar a year from now is worth exactly the same as a dollar today.", false, "Today's dollar can earn a return."]]),
    gen("5.1-03", 1, function (R) {
      var r = R.pick([5, 10, 20]), fv = R.pick([105, 110, 120, 210, 220, 240, 550, 1100]), pv = fv / (1 + r / 100), right = c2(R, pv);
      if (Math.abs(pv - Math.round(pv)) > 0.001) { fv = Math.round(100 * (1 + r / 100)) * R.pick([1, 2, 5]); pv = fv / (1 + r / 100); right = c2(R, pv); }
      return { q: "You'll receive " + m(R, fv) + " in one year. The rate is " + r + "% a year. What's that worth today?",
        a: [right, m(R, fv) + " ÷ " + (1 + r / 100) + " = " + right + "."],
        d: R.uniq(right, [[c2(R, fv), "Discount it back a year."], [c2(R, fv * (1 + r / 100)), "That grows it forward instead."], [c2(R, fv * (1 - r / 100)), "Divide by (1 + rate) rather than subtracting " + r + "%."]]).slice(0, 3) };
    }),
    tf("5.1-04", 1, [
      ["Compounding means earning returns on earlier returns, not just on the original amount.", true, "That's why money grows faster over time."],
      ["Compounding means earning the same dollar amount of interest every year.", false, "That's simple interest."]]),
    mc("5.1-05", 1, [
      { q: "What does discounting do?", a: ["Works out what money arriving later is worth today", "Present value."],
        d: [["Works out a store's sale price", "Different kind of discount."], ["Adds interest to money today", "That's compounding forward."]] }]),
    tf("5.1-06", 1, [
      ["The further away a payment is, the less it's worth today.", true, "More years to discount over."],
      ["The further away a payment is, the more it's worth today.", false, "It's worth less."]]),
    gen("5.1-07", 1, function (R) {
      var p = R.pick([100, 1000]), r = R.pick([5, 10]), n = R.pick([2, 3]), fv = p * Math.pow(1 + r / 100, n), right = c2(R, fv);
      return { q: "You invest " + m(R, p) + " at " + r + "% a year for " + n + " years, leaving the interest in. What do you end up with?",
        a: [right, m(R, p) + " × " + (1 + r / 100) + "^" + n + " = " + right + "."],
        d: R.uniq(right, [[c2(R, p * (1 + r * n / 100)), "Close, but interest earns interest too."], [c2(R, p * (1 + r / 100)), "That's one year."], [c2(R, p + r * n), "Interest is a percentage of the balance."]]).slice(0, 3) };
    }),
    mc("5.1-08", 1, [
      { q: "A friend is offered $1,000 today or $1,000 in three years and says it makes no difference. What's missing?", a: ["Money today can be invested and grow, so $1,000 now is worth more", "That's the time value of money."],
        d: [["Nothing: a dollar is a dollar", "Money now can earn a return."], ["$1,000 later is worth more because it's further away", "Later money is worth less today, not more."]] }]),
    tf("5.1-09", 1, [
      ["A higher interest rate makes a future payment worth less today.", true, "You divide by a bigger number."],
      ["A higher interest rate makes a future payment worth more today.", false, "It's worth less."]]),
    mc("5.1-10", 1, [
      { q: "Why might money promised in the future be worth less, besides lost interest?", a: ["It might not be paid at all", "Later money is less certain."],
        d: [["It's always paid in a different currency", "Not the reason."], ["Future money is taxed twice", "Not the reason."]] }]),
    tf("5.1-11", 1, [
      ["Present value is what a future amount is worth today.", true, "Future amount ÷ (1 + rate) per year."],
      ["Present value is what today's money will be worth in the future.", false, "That's future value."]]),
    gen("5.1-12", 1, function (R) {
      var a = R.pick([450, 900, 1800]), fvB = a * R.pick([1.02, 1.05, 1.3, 1.4]), r = R.pick([5, 10]), n = R.pick([2, 3]), pvB = fvB / Math.pow(1 + r / 100, n);
      fvB = Math.round(fvB / 10) * 10; pvB = fvB / Math.pow(1 + r / 100, n);
      var aWins = a > pvB, right = aWins ? "Option A: " + m(R, a) + " today" : "Option B: " + m(R, fvB) + " in " + n + " years";
      if (Math.abs(a - pvB) < 1) { fvB += 20; pvB = fvB / Math.pow(1 + r / 100, n); aWins = a > pvB; right = aWins ? "Option A: " + m(R, a) + " today" : "Option B: " + m(R, fvB) + " in " + n + " years"; }
      return { q: "Option A: " + m(R, a) + " today. Option B: " + m(R, fvB) + " in " + n + " years. The rate is " + r + "% a year. Which is worth more today?",
        a: [right, "Option B is worth " + m(R, fvB) + " ÷ " + (1 + r / 100) + "^" + n + " ≈ " + m(R, pvB) + " today."],
        d: [[aWins ? "Option B: " + m(R, fvB) + " in " + n + " years" : "Option A: " + m(R, a) + " today", "Discount B to today: ≈ " + m(R, pvB) + "."], ["They're worth exactly the same", "Discount B and compare."]] };
    }),
    tf("5.1-13", 1, [
      ["Every valuation in finance, of bonds, stocks or businesses, is built on discounting future cash.", true, "Worth = future cash, discounted."],
      ["Stocks are valued without any reference to future cash.", false, "Their value rests on future cash."]]),
    mc("5.1-14", 1, [
      { q: "$100 at 5% a year for 15 years grows to about…", a: ["$208", "100 × 1.05¹⁵."],
        d: [["$175", "That's simple interest: 5% of $100 each year."], ["$105", "That's one year."]] }]),
    tf("5.1-15", 1, [
      ["Inflation is another reason a dollar later can buy less than a dollar today.", true, "Prices rise over time."],
      ["Inflation makes future dollars buy more.", false, "It makes them buy less."]]),
    mc("5.1-16", 1, [
      { q: "$100 arriving in 15 years. At 5% a year it's worth about $48 today. At 10%, it's worth…", a: ["About $24", "A higher rate shrinks it more."],
        d: [["About $96", "A higher rate lowers present value."], ["About $48", "The rate changed."]] }]),

    // ---------- Level 2: Applied ----------
    sc("5.1-20", 2, [
      { s: "You're offered $1,000 in 3 years. The rate is 5% a year.",
        p: [{ q: "What's it worth in 2 years' time, one year before payment?", a: ["About $952", "$1,000 ÷ 1.05."], d: [["$1,050", "That grows it; discount it."], ["$950", "Divide by 1.05 rather than subtracting 5%."]] },
            { q: "What's it worth today?", a: ["About $864", "$1,000 ÷ 1.05³."], d: [["$850", "That subtracts 3 × 5% instead of compounding."], ["$1,000", "Discount it."]] },
            { q: "If the rate were 8% instead, today's value would be…", a: ["Lower: about $794", "$1,000 ÷ 1.08³."], d: [["Higher", "A higher rate lowers present value."], ["Unchanged", "The rate is in the calculation."]] }] }]),
    gen("5.1-21", 2, function (R) {
      var r = R.pick([3, 4, 6, 8, 9, 12]), yrs = Math.round(72 / r), right = "About " + yrs + " years";
      return { q: "Using the rule of 72 (years to double ≈ 72 ÷ the rate), about how long does money take to double at " + r + "% a year?",
        a: [right, "72 ÷ " + r + " = " + yrs + "."],
        d: R.uniq(right, [["About " + Math.round(100 / r) + " years", "That's 100 ÷ rate: simple interest."], ["About " + (r * 2) + " years", "Divide 72 by the rate."], ["About " + Math.round(72 / r / 2) + " years", "Recompute: 72 ÷ rate."]]).slice(0, 3) };
    }),
    tf("5.1-22", 2, [
      ["Over long periods, compounding makes a big difference: small differences in rates add up to large differences in results.", true, "Time magnifies compounding."],
      ["Compounding barely matters over long periods.", false, "It matters most over long periods."]]),
    gen("5.1-23", 2, function (R) {
      var fv = R.pick([1000, 2000, 5000, 10000]), r = R.pick([4, 5, 6, 8, 10]), n = R.pick([5, 10]), pv = fv / Math.pow(1 + r / 100, n), right = m(R, pv);
      return { q: "What is " + m(R, fv) + " received in " + n + " years worth today, at " + r + "% a year?",
        a: [right, m(R, fv) + " ÷ " + (1 + r / 100) + "^" + n + " ≈ " + right + "."],
        d: R.uniq(right, [[m(R, fv * (1 - r * n / 100)), "Discounting compounds: divide by (1 + rate) each year."], [m(R, fv / (1 + r / 100)), "That's one year of discounting."], [m(R, fv * Math.pow(1 + r / 100, n)), "That grows it instead."]]).slice(0, 3) };
    }),
    mc("5.1-24", 2, [
      { q: "A lottery offers $1 million now or $1.5 million in 10 years. At a 5% rate, which is worth more today?", a: ["$1 million now: $1.5 million in 10 years is worth about $921,000 today", "$1.5m ÷ 1.05¹⁰."],
        d: [["$1.5 million later: it's bigger", "Discount it first."], ["They're equal", "They differ once discounted."]] }]),
    tf("5.1-25", 2, [
      ["A payment due in 30 years is very sensitive to the rate used to discount it.", true, "Small rate changes compound over many years."],
      ["Distant payments are barely affected by the discount rate.", false, "They're the most affected."]]),
    gen("5.1-26", 2, function (R) {
      var fv = 1000, n = R.pick([10, 20, 30]), r1 = R.pick([4, 5]), r2 = r1 + R.pick([1, 2]), p1 = fv / Math.pow(1 + r1 / 100, n), p2 = fv / Math.pow(1 + r2 / 100, n), ch = Math.round((p2 / p1 - 1) * 1000) / 10, right = "About −" + Math.abs(ch) + "%";
      return { q: "$1,000 is due in " + n + " years. The discount rate rises from " + r1 + "% to " + r2 + "%. By roughly how much does its value today change?",
        a: [right, "From " + m(R, p1) + " to " + m(R, p2) + "."],
        d: R.uniq(right, [["About −" + (r2 - r1) + "%", "Far-off payments react much more to the rate."], ["About +" + Math.abs(ch) + "%", "A higher rate lowers the value."], ["No change", "The rate changed."]]).slice(0, 3) };
    }),
    mc("5.1-27", 2, [
      { q: "Why does a company paying out cash far in the future react more to rate changes than one paying cash soon?", a: ["Distant cash is discounted over more years, so rate changes compound", "More years, bigger effect."],
        d: [["Near-term cash isn't discounted", "It's discounted, just less."], ["It doesn't react more", "It does."]] }]),
    tf("5.1-28", 2, [
      ["Saving $100 a month from age 20 can end up worth far more than saving $200 a month from age 40, because of extra years of compounding.", true, "Time is the big lever."],
      ["Starting to save later never makes a difference.", false, "Compounding needs time."]]),
    gen("5.1-29", 2, function (R) {
      var target = R.pick([1000, 5000, 10000]), r = R.pick([5, 8, 10]), n = R.pick([1, 2]), pv = target / Math.pow(1 + r / 100, n), right = m(R, pv);
      return { q: "You need " + m(R, target) + " in " + n + " year" + (n > 1 ? "s" : "") + ". How much must you invest today at " + r + "% a year?",
        a: [right, m(R, target) + " ÷ " + (1 + r / 100) + (n > 1 ? "^" + n : "") + " ≈ " + right + "."],
        d: R.uniq(right, [[m(R, target), "It will grow, so you need less today."], [m(R, target * (1 - r * n / 100)), "Divide by (1 + rate) per year rather than subtracting."], [m(R, target * Math.pow(1 + r / 100, n)), "That's the amount grown forward."]]).slice(0, 3) };
    }),
    tf("5.1-30", 2, [
      ["The rate used for discounting should reflect how risky the future payment is.", true, "Next lesson: the discount rate."],
      ["Every future payment should be discounted at the same rate, whatever its risk.", false, "Riskier payments need higher rates."]]),
    mc("5.1-31", 2, [
      { q: "A friend says a $10,000 payment in 40 years is \"basically free money worth $10,000\". At 6% a year, it's worth about…", a: ["$970 today", "$10,000 ÷ 1.06⁴⁰ ≈ $972."],
        d: [["$10,000 today", "Discount it."], ["$7,600 today", "Discounting compounds over 40 years."]] }]),
    tf("5.1-32", 2, [
      ["Present value and future value are two views of the same idea, using the same rate.", true, "One grows forward, the other discounts back."],
      ["Present value and future value use unrelated formulas.", false, "They mirror each other."]]),
    gen("5.1-33", 2, function (R) {
      var c = R.pick([100, 200, 500]), r = R.pick([5, 10]), pv = c / (1 + r / 100) + c / Math.pow(1 + r / 100, 2) + c / Math.pow(1 + r / 100, 3), right = m(R, pv);
      return { q: "You'll receive " + m(R, c) + " at the end of each of the next 3 years. At " + r + "% a year, what are the three payments worth today?",
        a: [right, "Discount each one: " + m(R, c / (1 + r / 100)) + " + " + m(R, c / Math.pow(1 + r / 100, 2)) + " + " + m(R, c / Math.pow(1 + r / 100, 3)) + " ≈ " + right + "."],
        d: R.uniq(right, [[m(R, c * 3), "Each payment needs discounting."], [m(R, c * 3 / (1 + r / 100)), "Later payments are discounted more."], [m(R, c * 3 * Math.pow(1 + r / 100, 3)), "That grows them forward."]]).slice(0, 3) };
    }),
    sc("5.1-34", 2, [
      { s: "A college fund grows at 6% a year. You put in $5,000 today.",
        p: [{ q: "After 1 year?", a: ["$5,300", "$5,000 × 1.06."], d: [["$5,600", "6%, not 12%."], ["$5,006", "6% of $5,000 is $300."]] },
            { q: "After 12 years? (Rule of 72: money doubles in about 72 ÷ the rate years.)", a: ["About $10,000: it doubles", "72 ÷ 6 = 12 years."], d: [["$8,600", "That's simple interest."], ["$5,720", "That's only 12 × $60."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.1-40", 3, function (R) {
      var c = R.pick([100, 1000]), r = R.pick([4, 5, 8, 10]), right = m(R, c / (r / 100));
      return { q: "A payment of " + m(R, c) + " a year arrives forever, starting next year. At a " + r + "% rate, what's it worth today (a perpetuity: payment ÷ rate)?",
        a: [right, m(R, c) + " ÷ " + (r / 100) + " = " + right + "."],
        d: R.uniq(right, [[m(R, c * r), "Divide by the rate as a decimal."], [m(R, c * 100), "Recompute: payment ÷ rate."], [m(R, c / (r / 100) / 2), "Recompute: payment ÷ rate."]]).slice(0, 3) };
    }),
    tf("5.1-41", 3, [
      ["Bond prices fall when interest rates rise because their fixed future payments are discounted at a higher rate.", true, "Lesson 0.5 meets lesson 5.1."],
      ["Bond prices rise when interest rates rise.", false, "They fall."]]),
    mc("5.1-42", 3, [
      { q: "Annual rate 12%, compounded monthly (1% a month). After a year, $100 becomes about…", a: ["$112.68", "1.01¹² ≈ 1.1268."],
        d: [["$112.00", "Monthly compounding earns a little more than 12%."], ["$101.00", "That's one month."]] }]),
    tf("5.1-43", 3, [
      ["A payment's present value roughly halves when it's pushed 12 years further out at 6% a year.", true, "Rule of 72 in reverse."],
      ["Pushing a payment 12 years later at 6% leaves its present value unchanged.", false, "It roughly halves."]]),
    gen("5.1-44", 3, function (R) {
      var p = R.pick([1000, 5000]), r1 = R.pick([5, 6]), r2 = r1 + 2, n = R.pick([20, 30]), f1 = p * Math.pow(1 + r1 / 100, n), f2 = p * Math.pow(1 + r2 / 100, n), right = m(R, f2 - f1);
      return { q: m(R, p) + " is invested for " + n + " years. How much more does it end with at " + r2 + "% a year than at " + r1 + "%?",
        a: [right, m(R, f2) + " − " + m(R, f1) + " = " + right + ". Small rate gaps compound into big differences."],
        d: R.uniq(right, [[m(R, p * 0.02 * n), "That's simple interest on the gap."], [m(R, p * 0.02), "That's one year's difference."], [m(R, (f2 - f1) / 2), "Recompute both balances."]]).slice(0, 3) };
    }),
    sc("5.1-45", 3, [
      { s: "A company will receive a $10 million payment from a customer in 2 years. It can borrow and invest at 6% a year.",
        p: [{ q: "What's the payment worth today?", a: ["About $8.9 million", "$10m ÷ 1.06²."], d: [["$10 million", "Discount it."], ["$8.8 million", "That subtracts 12% instead of compounding."]] },
            { q: "A bank offers $9.2 million now for the right to the payment. Should the company take it?", a: ["Yes: $9.2 million beats its present value of about $8.9 million", "Compare like with like, today."], d: [["No: $10 million is more", "Compare values today."], ["It can't be judged", "Compare present values."]] }] }]),
    tf("5.1-46", 3, [
      ["A perpetuity paying $5 a year forever is worth $100 at a 5% rate, but $50 at 10%.", true, "Payment ÷ rate."],
      ["A perpetuity's value doesn't depend on the rate.", false, "Payment ÷ rate."]]),
    mc("5.1-47", 3, [
      { q: "Why do long-dated bonds swing in price more than short-dated ones when rates move?", a: ["Their payments are further away, so rate changes compound over more years", "Duration."],
        d: [["They pay less interest", "Not the reason."], ["Short bonds aren't discounted", "They are, over fewer years."]] }]),
    tf("5.1-48", 3, [
      ["Doubling the discount rate more than halves the present value of a payment due many years out.", true, "The effect compounds."],
      ["Doubling the discount rate exactly halves every present value.", false, "For distant payments the effect is much bigger."]]),
    mc("5.1-49", 3, [
      { q: "A desk note says a stock is a \"long-duration asset\". What does that mean?", a: ["Most of its value comes from cash expected far in the future", "So it's sensitive to rates (lesson 5.5)."],
        d: [["It has been listed for a long time", "It's about when its cash arrives."], ["Its shares never trade", "Irrelevant."]] }]),
    tf("5.1-50", 3, [
      ["Discounting is how a market compares cash arriving at different times on a fair basis.", true, "It converts everything into today's money."],
      ["Cash arriving at different times can't be compared.", false, "Discounting compares it."]]),
    mc("5.1-51", 3, [
      { q: "At an 8% rate, about how many years does it take for a future payment's present value to fall to half?", a: ["About 9 years", "72 ÷ 8."],
        d: [["About 12.5 years", "That's 100 ÷ 8."], ["About 4 years", "Recompute: 72 ÷ 8."]] }])
  ]);
})(window.P0Bank);
