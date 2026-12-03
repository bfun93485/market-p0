/* Question bank, skill 3.6: Debt: help or harm? (D44, D57). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Debt-to-equity = debt ÷ equity (the SEC's beginners' guide uses total liabilities ÷ equity; definitions vary).
   Interest coverage = operating profit (EBIT) ÷ interest expense. Net debt ÷ EBITDA = (debt − cash) ÷ EBITDA.
   After-tax cost of debt = rate × (1 − tax rate). Sunny Cup: 200 ÷ 150 ≈ 1.3; 90 ÷ 10 = 9×; (200 − 140) ÷ 140 ≈ 0.4×. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("3.6", [
    // ---------- Level 1: Foundation ----------
    gen("3.6-01", 1, function (R) {
      var r = R.pick([0.25, 0.5, 1.5, 2, 2.5, 3, 4]), eq = R.int(2, 40) * 10000, debt = eq * r, right = k(r);
      return { q: "Debt is " + m(R, debt) + " and equity is " + m(R, eq) + ". What's debt-to-equity?",
        a: [right, m(R, debt) + " ÷ " + m(R, eq) + " = " + right + ": " + R.money(r, 2) + " borrowed for each $1 the owners have in."],
        d: R.uniq(right, [[k(1 / r), "That's upside down."], [m(R, debt + eq), "That's a total, not a ratio."], [k(r * 2), "Check the division."]]).slice(0, 3) };
    }),
    tf("3.6-02", 1, [
      ["Debt-to-equity = debt ÷ shareholders' equity.", true, "Borrowing per dollar of the owners' money."],
      ["Debt-to-equity = equity ÷ debt.", false, "That's upside down."]]),
    gen("3.6-03", 1, function (R) {
      var c = R.pick([1.5, 2, 3, 4, 5, 8, 10]), intr = R.int(2, 30) * 2000, op = intr * c, right = k(c) + "×";
      return { q: "Operating profit is " + m(R, op) + " and interest expense is " + m(R, intr) + ". What's interest coverage?",
        a: [right, m(R, op) + " ÷ " + m(R, intr) + " = " + right + "."],
        d: R.uniq(right, [[m(R, op - intr), "That's profit after interest, not coverage."], [k(1 / c) + "×", "That's upside down."], [k(c * 2) + "×", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.6-04", 1, [
      ["Interest coverage of about 1× means operating profit only just covers the interest.", true, "No cushion at all."],
      ["Interest coverage of 1× means a big safety cushion.", false, "It means almost none."]]),
    mc("3.6-05", 1, [
      { q: "A business earns 12% a year on new stores and can borrow at 5% to build more. If the stores do as planned, what happens for the owners?", a: ["They keep the 7-point gap on the borrowed money, so their return rises", "That's leverage working for them, as long as returns beat the interest cost."],
        d: [["Nothing: borrowed money can't raise the owners' return", "Earning more than the interest cost lifts the owners' return."], ["Their risk falls", "Debt raises risk: the interest is due even in a bad year."]] }]),
    tf("3.6-06", 1, [
      ["Interest usually reduces a company's tax bill, which makes debt cheaper.", true, "Interest is generally tax-deductible."],
      ["Interest can never reduce a company's tax bill.", false, "It usually does."]]),
    mc("3.6-07", 1, [
      { q: "Two families each pay $30,000 a year on a mortgage. One earns $200,000; the other earns $50,000. Whose debt is riskier?", a: ["The $50,000 family's: payments take 60% of income", "What matters is payments next to income: 60% versus 15%."],
        d: [["The $200,000 family's, because they likely borrowed more", "Both pay the same; the lower income makes it riskier."], ["Neither: the payments are the same", "The same payments weigh far more on a smaller income."]] }]),
    tf("3.6-08", 1, [
      ["Debt amplifies both gains and losses for owners.", true, "Interest stays fixed while profits move."],
      ["Debt only amplifies gains.", false, "It amplifies losses too."]]),
    mc("3.6-09", 1, [
      { q: "Sunny Cup: loan $200,000, equity $150,000. What's its debt-to-equity?", a: ["About 1.3", "$200,000 ÷ $150,000."],
        d: [["0.75", "That's upside down."], ["$350,000", "That's a total."]] }]),
    tf("3.6-10", 1, [
      ["Some sources work out debt-to-equity using total liabilities instead of debt, so check the definition.", true, "The SEC's beginners' guide uses total liabilities."],
      ["Every source works out debt-to-equity the same way.", false, "Definitions vary."]]),
    mc("3.6-11", 1, [
      { q: "A friend refuses to own any company with debt: \"Debt is always bad.\" What's the better view?", a: ["Debt can raise returns; the risk depends on how much there is and how steady the profits are", "A utility with modest debt can be safer than a debt-free start-up."],
        d: [["They're right: debt always hurts owners", "Debt can lift owners' returns when the business earns more than the interest."], ["Debt doesn't matter at all", "Too much debt can sink a company in a bad year."]] }]),
    tf("3.6-12", 1, [
      ["Loan agreements often include covenants that limit a borrower's debt or require minimum coverage.", true, "Breaking them can let lenders demand changes."],
      ["Lenders can never attach conditions to a loan.", false, "Covenants are common."]]),
    mc("3.6-13", 1, [
      { q: "Which company would a lender worry about most if it took on heavy debt?", a: ["A company whose profits swing wildly from year to year", "A bad year could leave it unable to pay the interest."],
        d: [["A water utility with steady profits", "Steady profits make interest reliable to pay."], ["A grocery chain with stable sales", "Stable sales make payments more predictable."]] }]),
    gen("3.6-14", 1, function (R) {
      var e = R.int(5, 50) * 10000, mult = R.pick([0.5, 1, 1.5, 2, 3, 4]), cash = R.int(1, 10) * 5000, debt = e * mult + cash, right = k(mult) + "×";
      return { q: "Debt " + m(R, debt) + ", cash " + m(R, cash) + ", EBITDA " + m(R, e) + ". What's net debt ÷ EBITDA?",
        a: [right, "(" + m(R, debt) + " − " + m(R, cash) + ") ÷ " + m(R, e) + " = " + right + "."],
        d: R.uniq(right, [[k(debt / e) + "×", "Subtract the cash first."], [k((debt + cash) / e) + "×", "Net debt subtracts cash."], [k(e / (debt - cash)) + "×", "That's upside down."], [k(mult * 2) + "×", "Check the division."], [k(mult + 1) + "×", "Recompute: (debt − cash) ÷ EBITDA."], [k(mult / 2) + "×", "Check the division."], [k(mult * 3) + "×", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.6-15", 1, [
      ["When interest rates rise, companies with floating-rate debt pay more interest.", true, "Their rate resets."],
      ["Floating-rate debt costs stay fixed when rates rise.", false, "That's what fixed-rate debt does."]]),
    mc("3.6-16", 1, [
      { q: "Sunny Cup: operating profit $90,000, interest $10,000. What's its interest coverage?", a: ["9×", "$90,000 ÷ $10,000."],
        d: [["$80,000", "That's profit after interest."], ["0.11×", "That's upside down."]] }]),

    // ---------- Level 2: Applied ----------
    sc("3.6-20", 2, [
      { s: "Sunny Cup's year one: loan $200,000; equity $150,000; cash $140,000; operating profit $90,000; interest $10,000; EBITDA $140,000.",
        p: [{ q: "What's its debt-to-equity?", a: ["About 1.3", "$200,000 ÷ $150,000."], d: [["0.75", "That's upside down."], ["1.4", "Recompute: 200 ÷ 150."]] },
            { q: "What's its interest coverage?", a: ["9×", "$90,000 ÷ $10,000."], d: [["14×", "That uses EBITDA; coverage uses operating profit."], ["6×", "Recompute: 90 ÷ 10."]] },
            { q: "What's its net debt ÷ EBITDA?", a: ["About 0.4×", "($200,000 − $140,000) ÷ $140,000."], d: [["1.4×", "Subtract the cash first."], ["2.3×", "That's upside down."]] }] }]),
    gen("3.6-21", 2, function (R) {
      var I = R.pick([20, 25, 40]), E = 100, before = E - I, after = E / 2 - I, fall = Math.round((before - after) / before * 1000) / 10, right = fall + "%";
      return { q: "Operating profit is $" + E + ",000 and interest is $" + I + ",000. If operating profit halves, by about how much does profit after interest fall?",
        a: [right, "From $" + before + ",000 to $" + after + ",000: down " + right + ". Interest doesn't shrink, so the fall is bigger."],
        d: R.uniq(right, [["50%", "Interest stays the same, so profit after interest falls by more than half."], [Math.round(fall / 2 * 10) / 10 + "%", "Recompute: profit after interest before and after."], ["100%", "Some profit is left."]]).slice(0, 3) };
    }),
    tf("3.6-22", 2, [
      ["A company with interest coverage of 10× can absorb a big profit drop and still pay its interest.", true, "Profit could fall 90% before it no longer covers the interest."],
      ["Coverage of 10× means a company can't pay its interest.", false, "It can pay it ten times over."]]),
    gen("3.6-23", 2, function (R) {
      var aRisk = Math.random() < 0.5, cLo = R.pick([1.2, 1.5, 2]), cHi = R.pick([6, 8, 10]);
      var iA = R.int(2, 10) * 1000, iB = R.int(2, 10) * 1000, cA = aRisk ? cLo : cHi, cB = aRisk ? cHi : cLo, right = aRisk ? "Company A" : "Company B";
      var why = "Coverage: A " + k(cA) + "×, B " + k(cB) + "×.";
      return { q: "Company A: operating profit " + m(R, iA * cA) + ", interest " + m(R, iA) + ". Company B: operating profit " + m(R, iB * cB) + ", interest " + m(R, iB) + ". Profits fall sharply at both. Which is likelier to struggle with its interest?",
        a: [right, why + " Thinner coverage, less cushion."], d: [[aRisk ? "Company B" : "Company A", why], ["The one with the bigger interest bill in dollars", "Compare interest with profit, not dollars alone."]] };
    }),
    mc("3.6-24", 2, [
      { q: "Why are lenders wary when net debt is 6 times EBITDA?", a: ["It would take about six years of EBITDA to repay, leaving little room if profits fall", "High leverage."],
        d: [["It's very low leverage", "6× is high for most industries."], ["EBITDA is cash, so it's fine", "EBITDA isn't cash."]] }]),
    tf("3.6-25", 2, [
      ["Debt that comes due must be repaid or refinanced, which is risky when lenders are cautious.", true, "Refinancing risk."],
      ["When debt comes due, it simply disappears.", false, "It must be repaid or replaced."]]),
    gen("3.6-26", 2, function (R) {
      var r = R.pick([8, 10, 12]), i = R.pick([4, 5]), D = R.pick([0, 500, 750]), A = 1000, ni = A * r / 100 - D * i / 100, E = A - D, roe = Math.round(ni / E * 1000) / 10, right = roe + "%";
      return { q: "A business has $1,000,000 of assets earning " + r + "% a year. It's funded with " + m(R, D * 1000) + " of debt at " + i + "% and the rest by owners (ignore tax). What's its return on equity?",
        a: [right, "Profit " + m(R, ni * 1000) + " ÷ equity " + m(R, E * 1000) + " = " + right + "."],
        d: R.uniq(right, [[r + "%", D === 0 ? "Recompute: profit ÷ equity." : "That's with no debt; borrowing changes the return on equity."], [Math.round((r - i) * 10) / 10 + "%", "Divide profit after interest by the owners' money."], [Math.round(roe * 1.5 * 10) / 10 + "%", "Recompute: profit ÷ equity."], [Math.round(roe / 2 * 10) / 10 + "%", "Recompute: profit ÷ equity."]]).slice(0, 3) };
    }),
    mc("3.6-27", 2, [
      { q: "In a recession, which company is likeliest to miss interest payments?", a: ["One with interest coverage of 1.2×", "Almost no cushion."],
        d: [["One with coverage of 8×", "A big cushion."], ["One with coverage of 15×", "A very big cushion."]] }]),
    tf("3.6-28", 2, [
      ["Credit rating agencies look at measures like debt ÷ EBITDA and interest coverage.", true, "They grade how likely debt is to be repaid."],
      ["Credit ratings ignore a company's debt.", false, "Debt is central to them."]]),
    mc("3.6-29", 2, [
      { q: "Why is debt often cheaper than money from new shareholders?", a: ["Lenders are paid first, so they take less risk, and interest is usually tax-deductible", "Less risk, lower required return."],
        d: [["Lenders don't expect to be repaid", "They do."], ["Debt never has to be paid back", "It does."]] }]),
    gen("3.6-30", 2, function (R) {
      var dc = R.pick([20, 25, 40, 50, 60, 75]), total = R.int(4, 40) * 10000, debt = total * dc / 100, right = dc + "%";
      return { q: "Debt is " + m(R, debt) + " and equity is " + m(R, total - debt) + ". What's debt as a share of total capital (debt ÷ (debt + equity))?",
        a: [right, m(R, debt) + " ÷ " + m(R, total) + " = " + right + "."],
        d: R.uniq(right, [[(100 - dc) + "%", "That's the equity share."], [k(debt / (total - debt) * 100) + "%", "That's debt ÷ equity, not ÷ total capital."], [(dc / 2) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.6-31", 2, [
      ["Book equity can turn negative after large buybacks, making debt-to-equity meaningless.", true, "Look at coverage and debt ÷ EBITDA instead."],
      ["Equity on the balance sheet can never be negative.", false, "It can, after big losses or buybacks."]]),
    mc("3.6-32", 2, [
      { q: "Which signals the biggest debt risk?", a: ["Coverage of 1.5× and a large loan due next year", "Thin cushion and a refinancing coming."],
        d: [["Coverage of 12× and no debt due for 10 years", "Safe on both counts."], ["No debt at all", "No debt risk."]] }]),
    tf("3.6-33", 2, [
      ["Two companies with the same debt-to-equity can carry very different risk if one has much steadier profits.", true, "Steady profits make debt safer."],
      ["The same debt-to-equity always means the same risk.", false, "Profit stability matters too."]]),
    sc("3.6-34", 2, [
      { s: "Granite Freight: operating profit $50 million, interest $40 million. It has $300 million of debt due next year and $20 million of cash.",
        p: [{ q: "What's its interest coverage?", a: ["1.25×", "$50m ÷ $40m."], d: [["0.8×", "That's upside down."], ["$10 million", "That's profit after interest."]] },
            { q: "How risky is that?", a: ["Very: a small fall in profit could mean missed payments", "Almost no cushion."], d: [["Not at all: it's profitable", "Profit barely covers the interest."], ["It can't be judged", "Coverage judges exactly this."]] },
            { q: "What does the debt coming due add?", a: ["It must refinance $300 million soon, perhaps at higher rates, or find cash it doesn't have", "Refinancing risk on top of thin coverage."], d: [["Nothing: debt due next year doesn't matter", "It must be repaid or replaced."], ["It lowers its interest", "Refinancing may cost more."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.6-40", 3, function (R) {
      var c = R.pick([2, 4, 5, 8, 10]), fall = Math.round((1 - 1 / c) * 1000) / 10, right = fall + "%";
      return { q: "Interest coverage is " + c + "×. By how much could operating profit fall before it no longer covers the interest?",
        a: [right, "Coverage hits 1× when profit falls to 1/" + c + " of today's: a " + right + " fall."],
        d: R.uniq(right, [[Math.round(100 / c * 10) / 10 + "%", "That's what's left, not the fall."], [(c * 10) + "%", "Recompute: 1 − 1 ÷ coverage."], ["100%", "Coverage reaches 1× before profit hits zero."]]).slice(0, 3) };
    }),
    mc("3.6-41", 3, [
      { q: "What is a covenant breach?", a: ["Breaking a limit in a loan agreement, such as maximum debt ÷ EBITDA, which can let lenders demand changes or repayment", "Covenants protect lenders."],
        d: [["Paying a dividend", "Paying a dividend isn't a breach by itself."], ["Issuing new shares", "Not a loan term breach by itself."]] }]),
    tf("3.6-42", 3, [
      ["A company can be profitable and still default if it can't refinance debt coming due.", true, "Cash and refinancing matter, not just profit."],
      ["Profitable companies can't default.", false, "They can if they can't pay or refinance."]]),
    gen("3.6-43", 3, function (R) {
      var rate = R.pick([4, 5, 6, 8]), t = R.pick([21, 25]), right = k(rate * (1 - t / 100)) + "%";
      return { q: "A company borrows at " + rate + "% and its tax rate is " + t + "%. What's its after-tax cost of debt?",
        a: [right, rate + "% × (1 − " + t + "%) = " + right + "."],
        d: R.uniq(right, [[rate + "%", "Interest is usually tax-deductible: take off the tax saving."], [k(rate * t / 100) + "%", "That's the tax saving, not the cost."], [k(rate + rate * t / 100) + "%", "Tax lowers the cost."]]).slice(0, 3) };
    }),
    sc("3.6-44", 3, [
      { s: "A buyer pays $100 million for a business, using $70 million of debt at 8% and $30 million of its own money. The business earns $12 million of operating profit (ignore tax).",
        p: [{ q: "What's the yearly interest?", a: ["$5.6 million", "8% × $70m."], d: [["$8 million", "8% of the $100m price; only $70m is borrowed."], ["$2.4 million", "That's 8% of the $30m equity."]] },
            { q: "About what's the interest coverage?", a: ["2.1×", "$12m ÷ $5.6m."], d: [["1.5×", "Recompute: 12 ÷ 5.6."], ["6.4×", "That's profit after interest, in $ millions."]] },
            { q: "What return does the buyer earn on its $30 million?", a: ["About 21%", "($12m − $5.6m) ÷ $30m."], d: [["12%", "That's the return on the whole $100m."], ["40%", "Take off the interest first."]] }] }]),
    tf("3.6-45", 3, [
      ["Many analysts count lease obligations as debt.", true, "Long leases work like borrowing to use an asset."],
      ["Leases never count as obligations.", false, "They're often treated like debt."]]),
    mc("3.6-46", 3, [
      { q: "Why might a highly indebted company with a high ROE be a worse investment than a lower-ROE rival?", a: ["Its returns depend on borrowing, so a downturn could wipe out the owners", "Leverage cuts both ways."],
        d: [["A high ROE is always better", "Not when it comes from debt."], ["Debt has no effect on owners", "Lenders are paid first."]] }]),
    gen("3.6-47", 3, function (R) {
      var D = R.pick([100, 200, 400]), r = R.pick([4, 5]), d = R.pick([1, 2, 3]), c = R.pick([3, 4, 5]), I = D * r / 100, E = I * c, nc = Math.round(E / (D * (r + d) / 100) * 10) / 10, right = nc + "×";
      return { q: "A company has $" + D + " million of floating-rate debt at " + r + "% and operating profit of $" + E + " million (coverage " + c + "×). If rates rise " + d + " percentage point" + (d > 1 ? "s" : "") + ", what's its new interest coverage?",
        a: [right, "New interest " + R.big(D * (r + d) / 100 * 1e6) + "; $" + E + " million ÷ that = " + right + "."],
        d: R.uniq(right, [[c + "×", "The interest bill rose, so coverage fell."], [Math.round(c * (1 + d / r) * 10) / 10 + "×", "Higher interest means lower coverage."], [Math.max(c - d, 0.5) + "×", "Recompute: profit ÷ new interest."]]).slice(0, 3) };
    }),
    tf("3.6-48", 3, [
      ["Bondholders are paid before shareholders, so a company's bonds are usually less risky than its shares.", true, "Lenders stand first in line."],
      ["Shareholders are repaid before bondholders if a company fails.", false, "Lenders come first."]]),
    mc("3.6-49", 3, [
      { q: "Which kind of company can usually carry the most debt for its earnings?", a: ["A regulated utility with steady demand", "Predictable cash supports more borrowing."],
        d: [["A biotech start-up", "No steady profits."], ["An airline", "Profits swing with the economy."]] }]),
    gen("3.6-50", 3, function (R) {
      var c = R.pick([[2, 4], [3, 4], [2.5, 4], [2, 3.5], [3, 3.5], [2.5, 3.5]]), cur = c[0], cap = c[1], fall = Math.round((1 - cur / cap) * 1000) / 10, right = fall + "%";
      return { q: "A loan covenant caps debt at " + cap + "× EBITDA. The company is at " + cur + "×. If debt stays the same, how far can EBITDA fall before it breaches the covenant?",
        a: [right, "Breach when EBITDA falls to " + cur + "/" + cap + " of today's: a " + right + " fall."],
        d: R.uniq(right, [[Math.round(cur / cap * 1000) / 10 + "%", "That's what's left, not the fall."], [Math.round((cap - cur) * 100) / 10 + "%", "Recompute: 1 − current ÷ cap."], [(cap * 10) + "%", "Recompute: 1 − current ÷ cap."]]).slice(0, 3) };
    }),
    tf("3.6-51", 3, [
      ["Interest coverage uses operating profit, so a one-off gain below operating profit doesn't improve it.", true, "It's measured before such items."],
      ["One-off gains below operating profit raise interest coverage.", false, "They sit below operating profit."]])
  ]);
})(window.P0Bank);
