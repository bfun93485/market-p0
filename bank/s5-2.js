/* Question bank, skill 5.2: The discount rate: what investors require (D44, D60). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Required return = safe (Treasury) rate + risk premium; CAPM: rf + beta × equity risk premium (a textbook model, widely used).
   Damodaran's implied equity risk premium, 1 November 2026: 4.41% with a 10-year T-bond rate of 4.94% (so ~9% expected).
   $100 in 10 years ≈ $68 at 4%, ≈ $39 at 10%. Cost of equity is the required return on a stock. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(Math.round(x), 0); }
  function p1(x) { return (Math.round(x * 10) / 10) + "%"; }
  B.add("5.2", [
    // ---------- Level 1: Foundation ----------
    gen("5.2-01", 1, function (R) {
      var rf = R.pick([3, 4, 5]), prem = R.pick([2, 3, 4, 5, 6]), right = (rf + prem) + "%";
      return { q: "A Treasury bond pays " + rf + "%. Investors want an extra " + prem + "% for the risk of a stock. What's their required return?",
        a: [right, rf + "% + " + prem + "% = " + right + "."],
        d: R.uniq(right, [[rf + "%", "Add the risk premium."], [prem + "%", "Start from the safe rate."], [(rf * prem) + "%", "Add, don't multiply."]]).slice(0, 3) };
    }),
    tf("5.2-02", 1, [
      ["The discount rate is the return investors require to hold an investment.", true, "Also called the required return."],
      ["The discount rate is whatever return a company promises.", false, "It's what investors require for the risk."]]),
    mc("5.2-03", 1, [
      { q: "What's the usual starting point for a required return?", a: ["The rate on safe government bonds", "The risk-free rate."],
        d: [["Last year's stock return", "Too noisy."], ["The company's profit margin", "Not a return."]] }]),
    tf("5.2-04", 1, [
      ["Riskier investments need a higher required return.", true, "Investors want to be paid for risk."],
      ["Riskier investments get a lower required return.", false, "They need a higher one."]]),
    mc("5.2-05", 1, [
      { q: "The extra return investors demand for owning stocks instead of safe bonds is called…", a: ["The equity risk premium", "Stocks over safe bonds."],
        d: [["The dividend yield", "That's cash paid out."], ["The coupon", "That's a bond payment."]] }]),
    tf("5.2-06", 1, [
      ["When interest rates rise, required returns rise, and the value of future cash today falls.", true, "Discount at a higher rate."],
      ["When interest rates rise, future cash becomes worth more today.", false, "It's worth less."]]),
    gen("5.2-07", 1, function (R) {
      var r1 = R.pick([4, 5, 6]), r2 = r1 + R.pick([3, 4, 5]), n = 10, v1 = 100 / Math.pow(1 + r1 / 100, n), v2 = 100 / Math.pow(1 + r2 / 100, n);
      var right = "About " + m(R, v2) + " at " + r2 + "%, versus about " + m(R, v1) + " at " + r1 + "%";
      return { q: "$100 arrives in 10 years. What's it worth today at a " + r2 + "% rate, compared with " + r1 + "%?",
        a: [right, "100 ÷ " + (1 + r2 / 100) + "¹⁰. Riskier cash, higher rate, lower value."],
        d: [["About " + m(R, v1) + " at " + r2 + "%, versus about " + m(R, v2) + " at " + r1 + "%", "Higher rate, lower value."], ["$100 at either rate", "Discount it."]] };
    }),
    mc("5.2-08", 1, [
      { q: "Which is the misconception?", a: ["\"The same discount rate fits every investment.\"", "The rate should reflect risk."],
        d: [["\"Riskier cash gets a higher rate.\"", "That's true."], ["\"Higher rates lower present values.\"", "That's true."]] }]),
    tf("5.2-09", 1, [
      ["A stock's required return is also called its cost of equity.", true, "It's what the company's owners expect."],
      ["Cost of equity is the interest a company pays on its loans.", false, "That's the cost of debt."]]),
    mc("5.2-10", 1, [
      { q: "Why do investors demand more than the Treasury rate from stocks?", a: ["Stock returns are uncertain; they could lose money", "They want paying for risk."],
        d: [["Stocks are taxed less", "Not the reason."], ["Treasuries are illegal for most investors", "Not true."]] }]),
    tf("5.2-11", 1, [
      ["The required return is a minimum investors want on average, not a guaranteed return.", true, "Actual returns vary a lot."],
      ["A 9% required return means a stock is guaranteed to return 9%.", false, "Nothing is guaranteed."]]),
    mc("5.2-12", 1, [
      { q: "In November 2026, the 10-year Treasury was about 4.9% and one well-known estimate of the equity risk premium was about 4.4%. Expected return on U.S. stocks?", a: ["About 9%", "4.9% + 4.4%."],
        d: [["About 4.4%", "Add the safe rate."], ["About 0.5%", "Add them, don't subtract."]] }]),
    tf("5.2-13", 1, [
      ["The equity risk premium can't be observed directly; it has to be estimated.", true, "Different methods give different numbers."],
      ["The equity risk premium is a fixed number set by law.", false, "It's estimated."]]),
    mc("5.2-14", 1, [
      { q: "Two promises of $1,000 in 5 years: one from the U.S. Treasury, one from a startup. Which is worth more today?", a: ["The Treasury's: it's safer, so it's discounted at a lower rate", "Less risk, lower rate."],
        d: [["The startup's: it's more exciting", "Riskier cash is worth less today."], ["They're the same: both pay $1,000", "Risk changes the rate."]] }]),
    tf("5.2-15", 1, [
      ["If investors become more nervous, the risk premium they demand tends to rise.", true, "And stock prices tend to fall."],
      ["Nervous investors accept a lower risk premium.", false, "They demand a higher one."]]),
    mc("5.2-16", 1, [
      { q: "What does a higher discount rate do to the value of a company's future cash?", a: ["Lowers it", "Divide by a bigger number."],
        d: [["Raises it", "It lowers it."], ["Nothing", "It's in the calculation."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.2-20", 2, function (R) {
      var rf = R.pick([3, 4, 5]), erp = R.pick([4, 5, 6]), b = R.pick([0.5, 0.8, 1.2, 1.5, 2]), req = rf + b * erp, right = p1(req);
      return { q: "Using CAPM (required return = safe rate + beta × equity risk premium): safe rate " + rf + "%, beta " + b + ", equity risk premium " + erp + "%. What's the required return?",
        a: [right, rf + "% + " + b + " × " + erp + "% = " + right + "."],
        d: R.uniq(right, [[p1(rf + erp), "That ignores beta: it's the market's return."], [p1(b * erp), "Add the safe rate."], [p1((rf + erp) * b), "Multiply only the premium by beta."]]).slice(0, 3) };
    }),
    tf("5.2-21", 2, [
      ["Beta measures how much a stock tends to move with the overall market.", true, "Beta 1 = moves with it; 2 = twice as much."],
      ["Beta measures how big a company is.", false, "It measures sensitivity to the market."]]),
    mc("5.2-22", 2, [
      { q: "A stock has a beta of 1.0. Under CAPM its required return is…", a: ["The same as the market's", "Safe rate + 1 × premium."],
        d: [["The safe rate", "That's beta 0."], ["Double the market's", "That's not how beta works."]] }]),
    gen("5.2-23", 2, function (R) {
      var rf = R.pick([3, 4]), erp = R.pick([4, 5]), b1 = R.pick([0.6, 0.8]), b2 = R.pick([1.4, 1.6, 1.8]);
      var r1 = rf + b1 * erp, r2 = rf + b2 * erp, right = p1(r2 - r1);
      return { q: "Safe rate " + rf + "%, equity risk premium " + erp + "%. A utility has beta " + b1 + "; a chipmaker has beta " + b2 + ". How much higher is the chipmaker's required return?",
        a: [right, p1(r2) + " − " + p1(r1) + " = " + right + "."],
        d: R.uniq(right, [[p1(b2 - b1), "Multiply the beta gap by the premium."], ["0%", "Higher beta, higher required return."], [p1(r2), "That's the chipmaker's whole required return."]]).slice(0, 3) };
    }),
    sc("5.2-24", 2, [
      { s: "A company expects to pay $100 in 10 years. Analyst A uses a 4% discount rate; Analyst B uses 10%.",
        p: [{ q: "Analyst A's value today?", a: ["About $68", "$100 ÷ 1.04¹⁰."], d: [["About $60", "Discounting compounds."], ["About $96", "That's one year."]] },
            { q: "Analyst B's value today?", a: ["About $39", "$100 ÷ 1.10¹⁰."], d: [["About $50", "Recompute: $100 ÷ 1.10¹⁰."], ["About $68", "That's at 4%."]] },
            { q: "What drives the gap?", a: ["The discount rate alone: same cash, very different values", "The rate matters as much as the cash."], d: [["Different cash forecasts", "The cash is the same."], ["Rounding", "It's a big gap."]] }] }]),
    tf("5.2-25", 2, [
      ["When the 10-year Treasury yield rises, stock valuations tend to come under pressure.", true, "The safe rate feeds every required return."],
      ["Treasury yields have nothing to do with stock values.", false, "They're the base of the discount rate."]]),
    mc("5.2-26", 2, [
      { q: "A company's stock has a beta of 0.5. What does that suggest?", a: ["It tends to move about half as much as the market", "Lower risk, lower required return."],
        d: [["It moves twice as much as the market", "That's beta 2."], ["It never moves", "That's beta 0, and rare."]] }]),
    gen("5.2-27", 2, function (R) {
      var rf = R.pick([3, 4, 5]), erp = R.pick([4, 5, 6]), b = R.pick([0.8, 1, 1.2, 1.5]), d = R.pick([1, -1]), rf2 = rf + d, base = rf + b * erp, now = rf2 + b * erp, right = p1(now);
      return { q: "A stock's required return is " + p1(base) + " (safe rate " + rf + "%, beta " + b + ", premium " + erp + "%). The safe rate " + (d > 0 ? "rises" : "falls") + " to " + rf2 + "%, all else equal. New required return?",
        a: [right, rf2 + "% + " + b + " × " + erp + "% = " + right + "."],
        d: R.uniq(right, [[p1(base), "The safe rate changed."], [p1(base + d * b), "The safe rate passes straight through, not times beta."], [p1(base - d), "Check the direction."]]).slice(0, 3) };
    }),
    tf("5.2-28", 2, [
      ["The company's cost of capital blends its cost of equity and its after-tax cost of debt.", true, "Weighted by how much of each it uses (WACC)."],
      ["A company's cost of capital is just its loan rate.", false, "It also includes what shareholders require."]]),
    mc("5.2-29", 2, [
      { q: "Debt is usually cheaper than equity for a company. Why?", a: ["Lenders are paid first and get interest that's tax-deductible", "Less risk for lenders."],
        d: [["Lenders don't care about risk", "They do, but they're first in line."], ["Equity never costs anything", "Owners expect a return."]] }]),
    gen("5.2-30", 2, function (R) {
      var we = R.pick([60, 70, 80]), ke = R.pick([9, 10, 11]), kd = R.pick([4, 5, 6]), w = (we * ke + (100 - we) * kd) / 100, right = p1(w);
      return { q: "A company is funded " + we + "% by equity (cost " + ke + "%) and " + (100 - we) + "% by debt (after-tax cost " + kd + "%). What's its weighted average cost of capital?",
        a: [right, we / 100 + " × " + ke + "% + " + (100 - we) / 100 + " × " + kd + "% = " + right + "."],
        d: R.uniq(right, [[p1((ke + kd) / 2), "Weight by how much of each it uses."], [ke + "%", "Include the cheaper debt."], [p1(ke + kd), "Weight them, don't add."]]).slice(0, 3) };
    }),
    tf("5.2-31", 2, [
      ["Because the discount rate drives every valuation, a 1-point change in it can move a stock's fair value a lot.", true, "Especially for long-lived cash flows."],
      ["Small changes in the discount rate barely change valuations.", false, "They often change them a lot."]]),
    mc("5.2-32", 2, [
      { q: "An analyst values a stock at a 7% required return; a colleague uses 9%. Who gets the higher value?", a: ["The analyst using 7%", "Lower rate, higher value."],
        d: [["The colleague using 9%", "Higher rate, lower value."], ["They get the same", "The rate matters."]] }]),
    tf("5.2-33", 2, [
      ["CAPM is a widely used textbook model, but its inputs (beta, the premium) are estimates and can be argued over.", true, "Treat the result as an estimate."],
      ["CAPM gives an exact, agreed required return for every stock.", false, "Its inputs are estimates."]]),
    mc("5.2-34", 2, [
      { q: "Which business likely has the higher required return?", a: ["A young biotech with one drug in trials", "More uncertain cash."],
        d: [["A regulated water utility", "Steady cash, lower risk."], ["They're the same", "Risk differs."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.2-40", 3, function (R) {
      var rf = R.pick([4, 4.5, 5]), erp = R.pick([4, 4.5, 5]), b = R.pick([0.9, 1.1, 1.3, 1.6]), req = rf + b * erp, right = p1(req);
      return { q: "Desk input sheet: 10-year Treasury " + rf + "%, implied equity risk premium " + erp + "%, regression beta " + b + ". Cost of equity by CAPM?",
        a: [right, rf + "% + " + b + " × " + erp + "% = " + right + "."],
        d: R.uniq(right, [[p1(rf + erp), "That's beta 1."], [p1(rf * b + erp), "Beta multiplies the premium, not the safe rate."], [p1(b * (rf + erp)), "Only the premium is scaled by beta."]]).slice(0, 3) };
    }),
    tf("5.2-41", 3, [
      ["A rise in the equity risk premium, with no change in Treasury yields, still lowers stock values.", true, "The required return rises either way."],
      ["Only Treasury yields affect required returns.", false, "The risk premium matters too."]]),
    sc("5.2-42", 3, [
      { s: "Safe rate 4%, equity risk premium 5%. A stock's beta is 1.4.",
        p: [{ q: "Required return?", a: ["11%", "4% + 1.4 × 5%."], d: [["9%", "That's beta 1."], ["7%", "Add the safe rate."]] },
            { q: "If a recession scare lifts the premium to 6%, the new required return is…", a: ["12.4%", "4% + 1.4 × 6%."], d: [["11%", "The premium changed."], ["12%", "Multiply the new premium by beta."]] },
            { q: "What happens to the stock's fair value, all else equal?", a: ["It falls", "Higher required return."], d: [["It rises", "Higher rate, lower value."], ["Nothing", "The rate is in the value."]] }] }]),
    mc("5.2-43", 3, [
      { q: "Why might two equally good analysts produce very different fair values for the same stock?", a: ["Small differences in their discount rates compound into large value gaps", "The rate is an estimate."],
        d: [["One of them must have made an arithmetic error", "Not necessarily."], ["Fair value doesn't depend on assumptions", "It depends heavily on them."]] }]),
    tf("5.2-44", 3, [
      ["An implied equity risk premium is backed out from current stock prices and expected cash flows.", true, "Damodaran's monthly estimate works this way."],
      ["An implied equity risk premium is just last year's stock return minus the Treasury rate.", false, "That's a historical, not an implied, premium."]]),
    gen("5.2-45", 3, function (R) {
      var c = R.pick([100, 1000]), r1 = R.pick([8, 9]), r2 = r1 + 1, n = R.pick([10, 20]), v1 = c / Math.pow(1 + r1 / 100, n), v2 = c / Math.pow(1 + r2 / 100, n), ch = Math.round((v2 / v1 - 1) * 100), right = "−" + Math.abs(ch) + "%";
      return { q: "A cash flow of " + m(R, c) + " arrives in " + n + " years. The required return rises from " + r1 + "% to " + r2 + "%. Roughly how much does its value today change?",
        a: [right, "From " + m(R, v1) + " to " + m(R, v2) + "."],
        d: R.uniq(right, [["−1%", "Far-off cash reacts far more."], ["+" + Math.abs(ch) + "%", "A higher rate lowers the value."], ["0%", "The rate changed."]]).slice(0, 3) };
    }),
    tf("5.2-46", 3, [
      ["A higher-beta stock should, in theory, deliver a higher average return over time, to pay for its extra market risk.", true, "That's CAPM's core claim; real data fit it only loosely."],
      ["CAPM says low-beta stocks should earn the highest returns.", false, "It says the opposite."]]),
    mc("5.2-47", 3, [
      { q: "A strategist says \"rates up, multiples down\". What's the logic?", a: ["Higher rates raise required returns, so each dollar of future profit is worth less today", "Lower P/E."],
        d: [["Higher rates make companies earn more", "That's not the logic."], ["Multiples and rates are unrelated", "They're linked through the discount rate."]] }]),
    tf("5.2-48", 3, [
      ["Using a company's average cost of capital for a much riskier new project can make the project look better than it is.", true, "Riskier projects need a higher rate."],
      ["Every project inside a company should use the same discount rate, whatever its risk.", false, "Match the rate to the risk."]]),
    mc("5.2-49", 3, [
      { q: "Damodaran's 1 November 2026 estimate: implied premium 4.41%, T-bond 4.94%. Under CAPM, a beta 1.2 stock's required return is about…", a: ["10.2%", "4.94% + 1.2 × 4.41%."],
        d: [["9.4%", "That's beta 1."], ["5.3%", "Add the T-bond rate."]] }]),
    tf("5.2-50", 3, [
      ["The required return and the expected return are the same idea from two sides: what investors demand, and what they expect at today's price.", true, "In a fair price, they match."],
      ["Required return and expected return can never be compared.", false, "Comparing them is how you judge a price."]]),
    mc("5.2-51", 3, [
      { q: "If investors' required return on a stock is 10% but, at today's price, they expect it to return 13%, the stock is…", a: ["Cheap: it offers more than they require", "Buyers would bid it up."],
        d: [["Expensive", "It offers more than required."], ["Fairly priced", "Expected beats required."]] }])
  ]);
})(window.P0Bank);
