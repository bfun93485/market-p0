/* Question bank, skill 2.9: Free cash flow vs EBITDA (D44, D53). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sunny Cup's year one (in $ thousands) matches the research report: EBIT 90, D&A 50, EBITDA 140, operating cash flow 100,
   capex 250, free cash flow −150. Free cash flow has no single official definition (it's a non-GAAP measure); the common
   one is operating cash flow minus capital expenditure. Lenders often size loans as a multiple of EBITDA. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function sm(R, x) { return (x < 0 ? "−" : "") + m(R, Math.abs(x)); }
  B.add("2.9", [
    // ---------- Level 1: Foundation ----------
    gen("2.9-01", 1, function (R) {
      var ocf = R.int(5, 80) * 100, cap = R.int(1, 60) * 100, f = ocf - cap, right = sm(R, f);
      return { q: "Operating cash flow is " + m(R, ocf) + " and capital expenditure is " + m(R, cap) + ". What's free cash flow?",
        a: [right, m(R, ocf) + " − " + m(R, cap) + " = " + right + "."],
        d: R.uniq(right, [[m(R, ocf + cap), "Capex is subtracted."], [m(R, ocf), "That's before capex."], [sm(R, -f), "Check the sign."], [m(R, cap), "That's the capex."]]).slice(0, 3) };
    }),
    tf("2.9-02", 1, [
      ["Free cash flow is operating cash flow minus capital expenditure.", true, "Cash left after keeping the equipment going."],
      ["Free cash flow is net income plus revenue.", false, "It's operating cash flow minus capex."]]),
    tf("2.9-03", 1, [
      ["EBITDA adds depreciation and amortization back to operating profit.", true, "Earnings before interest, taxes, depreciation and amortization."],
      ["EBITDA subtracts capital expenditure.", false, "EBITDA ignores capex entirely."]]),
    tf("2.9-04", 1, [
      ["EBITDA isn't cash: it ignores capex, working capital, interest and taxes.", true, "All of those use real cash."],
      ["EBITDA is the cash a business generates.", false, "That's the misconception this lesson fixes."]]),
    mc("2.9-05", 1, [
      { q: "What does EBITDA stand for?", a: ["Earnings before interest, taxes, depreciation and amortization", "Operating profit plus D&A."],
        d: [["Earnings after interest, taxes and dividends", "It's before interest and taxes, and adds back D&A."], ["Every business's income tax deductions and allowances", "It's an earnings measure."]] }]),
    mc("2.9-06", 1, [
      { q: "Sunny Cup's year one: EBITDA 140, free cash flow −150 (in $ thousands). What explains most of the gap?", a: ["The 250 spent on the roaster (capex)", "EBITDA ignores capex."],
        d: [["Depreciation", "Depreciation is added back in both; it isn't the gap."], ["Revenue", "Both start from the same business."]] }]),
    tf("2.9-07", 1, [
      ["Negative free cash flow can be normal for a young company investing heavily.", true, "But it can't last forever without new money."],
      ["Negative free cash flow always means a company is about to fail.", false, "It can mean heavy investment for growth."]]),
    mc("2.9-08", 1, [
      { q: "What can a company do with positive free cash flow?", a: ["Repay debt, pay dividends or buy back shares", "It's cash left over."],
        d: [["Nothing: it's only an accounting number", "It's real cash."], ["Only pay wages", "Wages are paid before free cash flow."]] }]),
    tf("2.9-09", 1, [
      ["A company can report positive EBITDA while burning cash.", true, "If capex, working capital, interest or tax use more cash."],
      ["Positive EBITDA guarantees a company's cash is rising.", false, "EBITDA ignores several big cash costs."]]),
    mc("2.9-10", 1, [
      { q: "A company reports EBITDA of $200 million but spends $180 million a year on new equipment. A friend calls the $200 million \"cash the owners can take out.\" What's wrong?", a: ["EBITDA ignores capex, interest, tax and working capital, so far less cash is left", "Free cash flow is the better measure of cash available."],
        d: [["Nothing: EBITDA is the cash the business makes", "It leaves out real cash costs like capex."], ["EBITDA is too low because it subtracts depreciation", "EBITDA is before depreciation and amortization; it adds them back."]] }]),
    tf("2.9-11", 1, [
      ["Free cash flow isn't an official accounting figure, so companies can define it slightly differently.", true, "Check how each company calculates it."],
      ["Free cash flow is defined exactly the same way by law for every company.", false, "It's a non-GAAP measure; definitions vary."]]),
    mc("2.9-12", 1, [
      { q: "Why is EBITDA popular?", a: ["It compares businesses' operating profit before financing, tax and depreciation choices", "Useful for comparison, not for cash."],
        d: [["Because it's always equal to cash", "It isn't cash."], ["Because it includes every cost", "It leaves several out."]] }]),
    tf("2.9-13", 1, [
      ["Lenders often look at debt as a multiple of EBITDA when deciding how much to lend.", true, "For example, debt of 3× EBITDA."],
      ["Lenders never look at EBITDA.", false, "It's widely used in lending."]]),
    mc("2.9-14", 1, [
      { q: "Which business is likely to have the biggest gap between EBITDA and free cash flow?", a: ["An airline buying new planes", "Heavy capex isn't in EBITDA."],
        d: [["A small online tutoring service", "It needs little equipment."], ["A consultancy with few assets", "Little capex."]] }]),
    tf("2.9-15", 1, [
      ["Free cash flow can be bigger than net income.", true, "For example, when depreciation is high and capex is low."],
      ["Free cash flow is always smaller than net income.", false, "It can be bigger or smaller."]]),
    mc("2.9-16", 1, [
      { q: "Operating cash flow is $300 and capex is $500. What's free cash flow?", a: ["−$200", "$300 − $500."],
        d: [["$800", "Capex is subtracted."], ["$200", "Check the sign."]] }]),

    // ---------- Level 2: Applied ----------
    gen("2.9-20", 2, function (R) {
      var ebit = R.int(10, 90) * 1000, da = R.int(5, 50) * 1000, right = m(R, ebit + da);
      return { q: "Operating profit (EBIT) is " + m(R, ebit) + " and depreciation and amortization total " + m(R, da) + ". What's EBITDA?",
        a: [right, m(R, ebit) + " + " + m(R, da) + "."],
        d: R.uniq(right, [[sm(R, ebit - da), "D&A is added back."], [m(R, ebit), "Add back the D&A."], [m(R, da), "Start from EBIT."]]) };
    }),
    gen("2.9-21", 2, function (R) {
      var ni = R.int(10, 60) * 1000, intr = R.int(1, 10) * 1000, tax = R.int(2, 20) * 1000, da = R.int(5, 40) * 1000, right = m(R, ni + intr + tax + da);
      return { q: "Net income " + m(R, ni) + "; interest " + m(R, intr) + "; taxes " + m(R, tax) + "; depreciation and amortization " + m(R, da) + ". What's EBITDA?",
        a: [right, "Add interest, taxes and D&A back to net income: " + right + "."],
        d: R.uniq(right, [[m(R, ni + da), "Interest and taxes are added back too."], [m(R, ni + intr + tax), "That's EBIT; add D&A."], [m(R, ni), "That's net income."]]) };
    }),
    gen("2.9-22", 2, function (R) {
      var ebitda = R.int(50, 150) * 1000, wc = R.int(1, 20) * 1000, intr = R.int(1, 10) * 1000, tax = R.int(5, 25) * 1000, cap = R.int(20, 150) * 1000;
      var ocf = ebitda - wc - intr - tax, f = ocf - cap, right = sm(R, f);
      return { q: "EBITDA is " + m(R, ebitda) + ". Working capital rises " + m(R, wc) + ", cash interest is " + m(R, intr) + ", cash taxes are " + m(R, tax) + " and capex is " + m(R, cap) + ". Roughly what's free cash flow?",
        a: [right, "Operating cash ≈ " + m(R, ebitda) + " − " + m(R, wc) + " − " + m(R, intr) + " − " + m(R, tax) + " = " + m(R, ocf) + "; minus capex " + m(R, cap) + " = " + right + "."],
        d: R.uniq(right, [[m(R, ebitda), "EBITDA isn't cash."], [sm(R, ebitda - cap), "Working capital, interest and taxes use cash too."], [m(R, ocf), "That's before capex."]]) };
    }),
    gen("2.9-23", 2, function (R) {
      // A always has the higher EBITDA; who has more free cash flow is decided first, at random
      var aWins = Math.random() < 0.5, A, Bc, fa, fb, n = 0;
      do {
        var base = R.int(20, 60) * 1000;
        A = { e: base + R.int(10, 40) * 1000 }; Bc = { e: base };
        A.o = Math.round(A.e * 0.7 / 1000) * 1000; Bc.o = Math.round(Bc.e * 0.8 / 1000) * 1000;
        A.c = R.int(2, Math.max(3, A.o / 1000 - 2)) * 1000; Bc.c = R.int(2, Math.max(3, Bc.o / 1000 - 2)) * 1000;
        fa = A.o - A.c; fb = Bc.o - Bc.c; n++;
      } while ((fa === fb || (fa > fb) !== aWins) && n < 200);
      aWins = fa > fb;
      var right = aWins ? "Company A" : "Company B";
      return { q: "Company A: EBITDA " + m(R, A.e) + ", operating cash flow " + m(R, A.o) + ", capex " + m(R, A.c) + ". Company B: EBITDA " + m(R, Bc.e) + ", operating cash flow " + m(R, Bc.o) + ", capex " + m(R, Bc.c) + ". Which produced more free cash flow?",
        a: [right, "Free cash flow: A " + m(R, fa) + ", B " + m(R, fb) + "."],
        d: [[aWins ? "Company B" : "Company A", "Free cash flow: A " + m(R, fa) + ", B " + m(R, fb) + ". EBITDA doesn't decide it."], ["You can't tell without their share prices", "Free cash flow is operating cash flow minus capex; prices aren't needed."], ["They're the same", "Their free cash flow differs."]] };
    }),
    tf("2.9-24", 2, [
      ["EBITDA margin is EBITDA divided by revenue.", true, "It's used to compare operating profitability."],
      ["EBITDA margin is EBITDA divided by capex.", false, "It's EBITDA ÷ revenue."]]),
    sc("2.9-25", 2, [
      { s: "Sunny Cup's year one (in $ thousands): EBIT 90; depreciation 50; working capital up 10; interest 10 and tax 20 paid in cash; roaster capex 250.",
        p: [{ q: "What's EBITDA?", a: ["140", "90 + 50."], d: [["40", "D&A is added back."], ["90", "Add back depreciation."]] },
            { q: "Roughly what's operating cash flow?", a: ["100", "140 − 10 − 10 − 20."], d: [["140", "EBITDA isn't cash."], ["150", "Interest and tax are paid in cash."]] },
            { q: "What's free cash flow?", a: ["−150", "100 − 250."], d: [["140", "EBITDA ignores capex."], ["+150", "Check the sign."]] }] }]),
    mc("2.9-26", 2, [
      { q: "What's the difference between maintenance capex and growth capex?", a: ["Maintenance keeps existing equipment going; growth adds new capacity", "Some investors subtract only maintenance capex when judging cash power."],
        d: [["Maintenance is paid in cash; growth isn't", "Both are cash."], ["There's no difference", "They serve different purposes."]] }]),
    tf("2.9-27", 2, [
      ["A software company paid up front by customers can have free cash flow above its net income.", true, "Deferred revenue brings cash in early, and capex is low."],
      ["Software companies always have free cash flow below net income.", false, "Up-front payments and low capex often lift it above."]]),
    mc("2.9-28", 2, [
      { q: "A company boasts \"record EBITDA\" while its debt keeps rising. What should you check?", a: ["Its free cash flow: capex, working capital, interest or tax may be eating the cash", "Rising debt hints that cash isn't keeping up."],
        d: [["Nothing: record EBITDA means plenty of cash", "EBITDA isn't cash."], ["Only its share price", "The question is about cash."]] }]),
    tf("2.9-29", 2, [
      ["EBITDA can be negative.", true, "If operating costs exceed revenue even before D&A."],
      ["EBITDA can never be negative.", false, "Loss-making businesses can have negative EBITDA."]]),
    mc("2.9-30", 2, [
      { q: "Why might two companies with the same EBITDA have very different free cash flow?", a: ["They differ in capex, working capital, interest or taxes", "EBITDA leaves all of these out."],
        d: [["They can't: same EBITDA means same cash", "EBITDA isn't cash."], ["Because one has more revenue", "Same EBITDA can come with different capex."]] }]),
    gen("2.9-31", 2, function (R) {
      var rev = R.pick([100, 200, 400, 500, 1000]) * 1000, mg = R.pick([10, 15, 20, 25, 30, 40]), e = rev * mg / 100, right = mg + "%";
      return { q: "Revenue is " + m(R, rev) + " and EBITDA is " + m(R, e) + ". What's the EBITDA margin?",
        a: [right, m(R, e) + " ÷ " + m(R, rev) + " = " + right + "."],
        d: R.uniq(right, [[(100 - mg) + "%", "That's the rest of revenue."], [Math.round(rev / e * 100) + "%", "That's upside down."], [mg / 10 + "%", "Check the division."]]) };
    }),
    tf("2.9-32", 2, [
      ["Interest and taxes are left out of EBITDA, but they're paid in real cash.", true, "That's part of why EBITDA overstates cash."],
      ["Interest and taxes aren't real cash costs.", false, "They're paid in cash."]]),
    mc("2.9-33", 2, [
      { q: "A company's free cash flow has been negative for five years and it keeps raising money. What's the risk?", a: ["If investors or lenders stop funding it, it may run out of cash", "It depends on outside money."],
        d: [["None: negative free cash flow is always healthy", "It's fine for a while, not forever."], ["Its EBITDA must be negative", "EBITDA can be positive with negative free cash flow."]] }]),
    tf("2.9-34", 2, [
      ["Free cash flow is the cash a business could use to pay its owners and lenders after investing to keep running.", true, "That's why investors value it."],
      ["Free cash flow is cash that must be spent on new equipment.", false, "It's what's left after capex."]]),

    // ---------- Level 3: Desk-level ----------
    gen("2.9-40", 3, function (R) {
      var e = R.int(10, 100) * 1000, k = R.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), d = e * k, right = k + "×";
      return { q: "A company has debt of " + m(R, d) + " and EBITDA of " + m(R, e) + ". What's its debt-to-EBITDA ratio?",
        a: [right, m(R, d) + " ÷ " + m(R, e) + " = " + k + ". Lenders get wary as this climbs."],
        d: R.uniq(right, [[Math.round(e / d * 100) / 100 + "×", "That's upside down."], [(k * 2) + "×", "Check the division."], [(k + 1) + "×", "Check the division."], [(k * 10) + "×", "Check the division."], [(k + 0.5) + "×", "Check the division."]]).slice(0, 3) };
    }),
    gen("2.9-41", 3, function (R) {
      var cap = R.pick([1, 2, 4, 5, 10]) * 1000000, y = R.pick([2, 4, 5, 8, 10]), f = cap * y / 100, right = y + "%";
      return { q: "A company's free cash flow is " + R.big(f) + " and its market value (market cap) is " + R.big(cap) + ". What's its free cash flow yield?",
        a: [right, R.big(f) + " ÷ " + R.big(cap) + " = " + right + ". Higher means more cash per dollar of price."],
        d: R.uniq(right, [[Math.round(cap / f) + "%", "That's upside down."], [(y * 10) + "%", "Check the division."], [y / 10 + "%", "Check the division."]]) };
    }),
    gen("2.9-42", 3, function (R) {
      var ni = R.int(10, 80) * 1000, pct = R.pick([40, 60, 80, 100, 120, 150]), f = ni * pct / 100, right = pct + "%";
      return { q: "Net income is " + m(R, ni) + " and free cash flow is " + m(R, f) + ". What's the free cash flow conversion (free cash flow ÷ net income)?",
        a: [right, m(R, f) + " ÷ " + m(R, ni) + " = " + right + (pct < 80 ? ": profit isn't fully turning into free cash." : ".")],
        d: R.uniq(right, [[Math.round(ni / f * 100) + "%", "That's upside down."], [(100 - pct) + "%", "Divide free cash flow by net income."], [pct * 2 + "%", "Check the division."]]) };
    }),
    tf("2.9-43", 3, [
      ["Unlevered free cash flow is measured before interest payments; levered free cash flow is after them.", true, "Unlevered is cash for all funders; levered is for shareholders."],
      ["Levered and unlevered free cash flow are always the same number.", false, "Interest separates them."]]),
    mc("2.9-44", 3, [
      { q: "Warren Buffett has long criticized EBITDA. What's the gist of his objection?", a: ["It ignores the real cost of replacing equipment (capex)", "Depreciation reflects a real cost."],
        d: [["It's too hard to calculate", "It's easy to calculate; the issue is what it leaves out."], ["It includes too many costs", "It includes too few."]] }]),
    sc("2.9-45", 3, [
      { s: "A tower company reports EBITDA of $500m. Cash interest is $150m, cash taxes $30m, working capital flat, and it spends $400m a year building new towers.",
        p: [{ q: "Roughly what's free cash flow?", a: ["−$80m", "500 − 150 − 30 − 400."], d: [["$500m", "EBITDA isn't cash."], ["$320m", "Subtract capex too."]] },
            { q: "If it cut new building to $100m of maintenance capex, what would free cash flow be?", a: ["+$220m", "500 − 150 − 30 − 100."], d: [["$500m", "Interest and tax still use cash."], ["−$80m", "That's with $400m of capex."]] },
            { q: "What does that tell an investor?", a: ["Most of the cash is being reinvested in growth; the business could produce cash if it slowed", "Negative free cash flow here reflects growth spending."], d: [["The business can never produce cash", "With less growth capex it would."], ["EBITDA is the cash it produces", "EBITDA isn't cash."]] }] }]),
    tf("2.9-46", 3, [
      ["Stock-based pay is added back in operating cash flow, which can make free cash flow look better than the true cost to owners.", true, "Owners pay through dilution instead of cash."],
      ["Stock-based pay always lowers free cash flow by its full amount.", false, "It's non-cash, so it's added back."]]),
    mc("2.9-47", 3, [
      { q: "A company changes its free cash flow definition to leave out \"growth capex\". What should an analyst do?", a: ["Recompute it the standard way and compare; a self-chosen definition can flatter", "Free cash flow is non-GAAP, so definitions need checking."],
        d: [["Accept it: companies can't define it", "They can, which is why you check."], ["Ignore free cash flow altogether", "It's still useful when calculated consistently."]] }]),
    gen("2.9-48", 3, function (R) {
      var e = R.int(20, 80) * 1000, lev = R.pick([2, 3, 4, 5]), debt = e * lev, cut = R.pick([20, 25, 40, 50]), newE = e * (1 - cut / 100), nl = Math.round(debt / newE * 10) / 10, right = nl + "×";
      return { q: "Debt is " + m(R, debt) + " and EBITDA is " + m(R, e) + " (" + lev + "×). If EBITDA falls " + cut + "% and debt stays the same, what's the new debt-to-EBITDA ratio?",
        a: [right, m(R, debt) + " ÷ " + m(R, newE) + " ≈ " + nl + "×. Leverage rises when earnings fall."],
        d: R.uniq(right, [[lev + "×", "EBITDA fell, so the ratio rises."], [Math.round(lev * (1 - cut / 100) * 10) / 10 + "×", "Leverage goes up, not down."], [(lev + 1) + "×", "Recompute: debt ÷ new EBITDA."]]) };
    }),
    tf("2.9-49", 3, [
      ["Loan agreements often include covenants that cap debt at a multiple of EBITDA.", true, "Breaching them can let lenders demand changes."],
      ["Loan agreements never refer to EBITDA.", false, "Debt-to-EBITDA covenants are common."]]),
    mc("2.9-50", 3, [
      { q: "Which pair best shows whether a company's EBITDA is turning into cash?", a: ["EBITDA and free cash flow, side by side over several years", "A persistent gap needs explaining."],
        d: [["EBITDA and the share price", "Price doesn't show cash conversion."], ["EBITDA and revenue only", "That's a margin, not cash conversion."]] }]),
    tf("2.9-51", 3, [
      ["Selling assets can lift operating-plus-investing cash in one year without improving the business's ongoing free cash flow.", true, "One-off sales aren't repeatable cash generation."],
      ["Cash from selling a factory counts as repeatable free cash flow.", false, "It's a one-off investing inflow."]])
  ]);
})(window.P0Bank);
