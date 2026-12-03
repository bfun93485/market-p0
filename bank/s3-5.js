/* Question bank, skill 3.5: Returns on the money invested (D44, D57). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   ROE = net income ÷ book equity. ROIC = EBIT × (1 − tax rate) ÷ (debt + equity − cash) (Damodaran's variable
   definitions). DuPont: ROE = net margin × asset turnover × assets ÷ equity. Fundamental growth ≈ retention ratio × ROE.
   Economic profit = (ROIC − cost of capital) × invested capital. Sunny Cup year one: ROE 60 ÷ 150 = 40%; ROIC = 90 × 0.75
   ÷ (200 + 150 − 140) ≈ 32%. January 2026 ROIC by industry (Damodaran): software 29%, air transport 8%, steel 7%. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function sm(R, x) { return (x < 0 ? "−" : "") + R.money(Math.abs(x), 0); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("3.5", [
    // ---------- Level 1: Foundation ----------
    gen("3.5-01", 1, function (R) {
      var roe = R.pick([5, 8, 10, 12, 15, 20, 25, 30, 40]), eq = R.int(2, 50) * 10000, ni = eq * roe / 100, right = roe + "%";
      return { q: "Net income is " + m(R, ni) + " and shareholders' equity is " + m(R, eq) + ". What's return on equity?",
        a: [right, m(R, ni) + " ÷ " + m(R, eq) + " = " + right + "."],
        d: R.uniq(right, [[k(eq / ni) + "%", "That's upside down."], [(roe * 10) + "%", "Check the division."], [k(roe / 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.5-02", 1, [
      ["Return on equity = net income ÷ shareholders' equity.", true, "Profit per dollar of the owners' money."],
      ["Return on equity = net income ÷ revenue.", false, "That's the net margin."]]),
    mc("3.5-03", 1, [
      { q: "Two stands each make $200. Stand A needed $1,000 to start; Stand B needed $10,000. What return does each earn?", a: ["A 20%, B 2%", "$200 ÷ $1,000 and $200 ÷ $10,000."],
        d: [["Both 20%", "B needed ten times the money."], ["A 2%, B 20%", "They're swapped."]] }]),
    tf("3.5-04", 1, [
      ["Profit in dollars alone doesn't show how good a business is.", true, "Compare it with the money it took to earn it."],
      ["The business with the biggest profit is always the best business.", false, "It may have needed far more money."]]),
    mc("3.5-05", 1, [
      { q: "Return on invested capital measures the return on…", a: ["All the money lenders and owners have put in", "Debt + equity − cash."],
        d: [["Only the owners' money", "That's return on equity."], ["Only the cash in the bank", "Cash is taken out of invested capital."]] }]),
    tf("3.5-06", 1, [
      ["Borrowing more can raise ROE even if the business doesn't improve.", true, "Smaller equity, same profit."],
      ["ROE can't be affected by how much a company borrows.", false, "Debt shrinks equity and lifts ROE."]]),
    mc("3.5-07", 1, [
      { q: "Sunny Cup's year one: net income $60,000, equity $150,000. What's its ROE?", a: ["40%", "$60,000 ÷ $150,000."],
        d: [["12%", "That's the net margin ($60,000 ÷ $500,000)."], ["250%", "That's upside down."]] }]),
    tf("3.5-08", 1, [
      ["A business adds value when its return on capital beats the return its lenders and owners require.", true, "That's the cost of capital test."],
      ["Any business that reports a profit is adding value.", false, "Not if it earns less than its money costs."]]),
    mc("3.5-09", 1, [
      { q: "All else equal, which is the better business?", a: ["One earning 25% on its capital", "More profit per dollar invested."],
        d: [["One earning 5% on its capital", "Lower return on the same money."], ["One with more revenue but a 3% return on capital", "Revenue isn't return."]] }]),
    tf("3.5-10", 1, [
      ["ROE isn't meaningful when a company's equity is negative.", true, "Dividing by a negative number gives nonsense."],
      ["Negative equity makes ROE extremely high and meaningful.", false, "It makes ROE meaningless."]]),
    mc("3.5-11", 1, [
      { q: "Company A earns $50 million on $1 billion of capital. Company B earns $20 million on $100 million. A friend says A is the better business because it earns more. What's the flaw?", a: ["Ignoring the capital: B earns 20% on its money, A only 5%", "Return on capital compares profit with the money it took."],
        d: [["There's no flaw: bigger profit means a better business", "A needed ten times the money to earn 2.5 times the profit."], ["B is better only because it's smaller", "Size isn't the reason; its return on capital is."]] }]),
    tf("3.5-12", 1, [
      ["ROIC counts debt as well as equity in the money invested.", true, "Debt + equity − cash."],
      ["ROIC ignores the company's debt.", false, "It includes the debt."]]),
    mc("3.5-13", 1, [
      { q: "Why can ROE look very high after years of big buybacks?", a: ["Buybacks shrink equity, so the same profit is a bigger return on it", "Smaller denominator."],
        d: [["Buybacks raise profit directly", "They don't change profit."], ["Buybacks add to equity", "They reduce it."]] }]),
    gen("3.5-14", 1, function (R) {
      var roic = R.pick([5, 8, 10, 12, 15, 20, 25]), ic = R.int(4, 40) * 10000, nopat = ic * roic / 100, cash = R.int(1, 5) * 5000;
      var eq = Math.round(ic * R.pick([0.4, 0.5, 0.6]) / 1000) * 1000, debt = ic - eq + cash, right = roic + "%";
      return { q: "After-tax operating profit is " + m(R, nopat) + ". Debt is " + m(R, debt) + ", equity " + m(R, eq) + " and cash " + m(R, cash) + ". What's ROIC (after-tax operating profit ÷ (debt + equity − cash))?",
        a: [right, "Invested capital = " + m(R, ic) + "; " + m(R, nopat) + " ÷ " + m(R, ic) + " = " + right + "."],
        d: R.uniq(right, [[k(nopat / (debt + eq) * 100) + "%", "Subtract the cash too."], [k(nopat / eq * 100) + "%", "That's on equity only."], [(roic * 2) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.5-15", 1, [
      ["A high ROE built on heavy borrowing carries more risk than the same ROE with little debt.", true, "Debt amplifies losses too."],
      ["A high ROE is always good, however it's achieved.", false, "Borrowing can produce it, with more risk."]]),
    mc("3.5-16", 1, [
      { q: "Return on assets (ROA) compares net income with…", a: ["Total assets", "Profit per dollar of everything the company owns."],
        d: [["Equity only", "That's ROE."], ["Revenue", "That's the net margin."]] }]),

    // ---------- Level 2: Applied ----------
    sc("3.5-20", 2, [
      { s: "Sunny Cup's year one: net income $60,000; equity $150,000; operating profit $90,000; tax rate 25%; loan $200,000; cash $140,000.",
        p: [{ q: "What's its ROE?", a: ["40%", "$60,000 ÷ $150,000."], d: [["12%", "That's the net margin."], ["29%", "Recompute: $60,000 ÷ $150,000."]] },
            { q: "What's its after-tax operating profit?", a: ["$67,500", "$90,000 × 0.75."], d: [["$90,000", "Take off the 25% tax."], ["$60,000", "That's net income, after interest too."]] },
            { q: "About what's its ROIC?", a: ["32%", "$67,500 ÷ ($200,000 + $150,000 − $140,000 = $210,000)."], d: [["19%", "That forgets to subtract the cash."], ["45%", "That's on equity only."]] }] }]),
    gen("3.5-21", 2, function (R) {
      var aWins = Math.random() < 0.5, pW = R.int(2, 6) * 100, cW = pW * R.pick([4, 5]), pL = pW + R.int(1, 5) * 100, cL = pL * R.pick([10, 20]);
      var A = aWins ? [pW, cW] : [pL, cL], Bc = aWins ? [pL, cL] : [pW, cW], right = aWins ? "Company A" : "Company B";
      var why = "Returns: A " + k(A[0] / A[1] * 100) + "%, B " + k(Bc[0] / Bc[1] * 100) + "%.";
      return { q: "Company A earns " + m(R, A[0] * 1000) + " on " + m(R, A[1] * 1000) + " of capital. Company B earns " + m(R, Bc[0] * 1000) + " on " + m(R, Bc[1] * 1000) + ". Which earns the better return on capital?",
        a: [right, why], d: [[aWins ? "Company B" : "Company A", why], ["The one with more profit in dollars", "More dollars, but on far more capital."]] };
    }),
    tf("3.5-22", 2, [
      ["If two companies earn the same profit, the one that needed less money to earn it is the better business.", true, "Higher return on capital."],
      ["If two companies earn the same profit, the one that needed more money is the better business.", false, "It earns a lower return."]]),
    gen("3.5-23", 2, function (R) {
      var nm = R.pick([5, 10, 20]), t = R.pick([0.5, 1, 2]), em = R.pick([1.5, 2, 3]), roe = nm * t * em, right = k(roe) + "%";
      return { q: "Net margin " + nm + "%; asset turnover (sales ÷ assets) " + t + "×; assets ÷ equity " + em + "×. What's ROE (the DuPont formula multiplies the three)?",
        a: [right, nm + "% × " + t + " × " + em + " = " + right + "."],
        d: R.uniq(right, [[k(nm * t) + "%", "That's return on assets; multiply by assets ÷ equity."], [k(nm * em) + "%", "Include the asset turnover."], [k(nm + t + em) + "%", "Multiply, don't add."], [k(roe * 2) + "%", "Recompute: margin × turnover × assets ÷ equity."], [k(nm * t + em) + "%", "Multiply all three."]]).slice(0, 3) };
    }),
    mc("3.5-24", 2, [
      { q: "A company's ROE jumped from 12% to 24% in a year while its profit stayed flat. What's the most likely cause?", a: ["Its equity halved, for example through buybacks paid for with debt", "Same profit, half the equity."],
        d: [["Its business doubled", "Profit was flat."], ["Its share price doubled", "ROE uses book equity, not the price."]] }]),
    tf("3.5-25", 2, [
      ["ROIC is harder to flatter with borrowing than ROE.", true, "It counts the debt too."],
      ["Borrowing flatters ROIC more than ROE.", false, "ROE is the one debt flatters."]]),
    gen("3.5-26", 2, function (R) {
      var ni = R.int(2, 9) * 10000, e1 = ni * R.pick([10, 8, 5]), e2 = e1 / 2, right = k(ni / e2 * 100) + "%";
      return { q: "Net income is " + m(R, ni) + ". A debt-funded buyback cuts equity from " + m(R, e1) + " to " + m(R, e2) + " (ignore the extra interest). What's the new ROE?",
        a: [right, m(R, ni) + " ÷ " + m(R, e2) + " = " + right + ": the same profit on half the equity."],
        d: R.uniq(right, [[k(ni / e1 * 100) + "%", "That's the old ROE."], [k(ni / e1 * 50) + "%", "Less equity raises ROE."], [k(ni / e2 * 200) + "%", "Check the division."]]).slice(0, 3) };
    }),
    mc("3.5-27", 2, [
      { q: "A business earns ROIC of 6% while its cost of capital is 9%. If it grows by investing more, what happens?", a: ["It destroys value: each new dollar earns less than it costs", "Growth only helps when ROIC beats the cost of capital."],
        d: [["It creates value because it's profitable", "Profitable isn't enough."], ["Nothing changes", "Each new dollar loses value."]] }]),
    tf("3.5-28", 2, [
      ["Software companies often earn high returns on capital because they need few physical assets.", true, "Little capital, lots of profit."],
      ["Software companies need huge factories, so their returns on capital are low.", false, "They need little physical capital."]]),
    mc("3.5-29", 2, [
      { q: "Which pair best shows how well a business uses its money?", a: ["ROIC alongside its cost of capital", "Is it earning more than its money costs?"],
        d: [["Revenue alongside the share price", "Neither is a return."], ["Profit in dollars alone", "That ignores the money it took."]] }]),
    gen("3.5-30", 2, function (R) {
      var roa = R.pick([2, 4, 5, 8, 10, 15]), as = R.int(5, 80) * 10000, ni = as * roa / 100, right = roa + "%";
      return { q: "Net income is " + m(R, ni) + " and total assets are " + m(R, as) + ". What's return on assets?",
        a: [right, m(R, ni) + " ÷ " + m(R, as) + " = " + right + "."],
        d: R.uniq(right, [[k(as / ni) + "%", "That's upside down."], [(roa * 10) + "%", "Check the division."], [k(roa / 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.5-31", 2, [
      ["ROE uses net income, after interest; ROIC uses operating profit, before interest.", true, "Each matches its funders."],
      ["ROE uses operating profit before interest.", false, "It uses net income, which belongs to owners."]]),
    mc("3.5-32", 2, [
      { q: "Stand A earns $300 on $1,500. Stand B earns $500 on $5,000. Which earns more per dollar invested?", a: ["Stand A: 20%, against 10%", "$300 ÷ $1,500 and $500 ÷ $5,000."],
        d: [["Stand B: it earns more", "More dollars on more than three times the money."], ["They're equal", "Their returns differ."]] }]),
    tf("3.5-33", 2, [
      ["A company that buys back so many shares that its equity turns negative can show a meaningless ROE.", true, "Use ROIC instead."],
      ["Negative equity means ROE is exactly 0%.", false, "It means ROE isn't meaningful."]]),
    sc("3.5-34", 2, [
      { s: "Two coffee chains each earn $10 million of net income. Chain A: equity $50 million, no debt. Chain B: equity $20 million, debt $30 million (ignore interest).",
        p: [{ q: "What's Chain A's ROE?", a: ["20%", "$10m ÷ $50m."], d: [["50%", "That's Chain B."], ["10%", "Divide by equity."]] },
            { q: "What's Chain B's ROE?", a: ["50%", "$10m ÷ $20m."], d: [["20%", "That's Chain A."], ["33%", "Divide by equity only."]] },
            { q: "Why is B's ROE higher?", a: ["It funds more of the business with debt, so equity is smaller: same profit, more risk", "Debt flatters ROE."], d: [["It's a better coffee business", "Both earn the same profit on the same total capital."], ["It has more customers", "Nothing here says so."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.5-40", 3, function (R) {
      var roic = R.pick([6, 8, 12, 15, 20]), wacc = R.pick([7, 8, 9, 10]), n = 0;
      while (roic === wacc && n++ < 10) wacc = R.pick([7, 8, 9, 10]);
      var ic = R.int(2, 20) * 1e6, ep = ic * (roic - wacc) / 100, right = sm(R, ep);
      return { q: "Invested capital is " + R.big(ic) + ", ROIC is " + roic + "% and the cost of capital is " + wacc + "%. What's the economic profit ((ROIC − cost of capital) × invested capital)?",
        a: [right, "(" + roic + "% − " + wacc + "%) × " + R.big(ic) + " = " + right + (ep < 0 ? ": it's destroying value." : ": value created this year.")],
        d: R.uniq(right, [[m(R, ic * roic / 100), "That's the after-tax operating profit, before charging for capital."], [sm(R, -ep), "Check the sign."], [m(R, ic * wacc / 100), "That's the charge for capital alone."]]).slice(0, 3) };
    }),
    mc("3.5-41", 3, [
      { q: "Why do analysts often say high-ROIC companies deserve higher P/Es?", a: ["Each dollar they reinvest earns a lot, so their profits can grow more valuably", "Growth is worth more when returns are high."],
        d: [["ROIC sets the P/E by law", "It's a judgment, not a rule."], ["High ROIC means no risk", "Risk still matters."]] }]),
    tf("3.5-42", 3, [
      ["Retention ratio × ROE gives a rough estimate of how fast earnings can grow from reinvestment.", true, "Kept profit, earning the company's return."],
      ["Growth from reinvestment doesn't depend on ROE.", false, "It depends on what the kept profit earns."]]),
    gen("3.5-43", 3, function (R) {
      var p = R.pick([20, 40, 50, 60, 75]), roe = R.pick([10, 12, 15, 20]), g = (100 - p) * roe / 100, right = k(g) + "%";
      return { q: "A company pays out " + p + "% of its profit and earns an ROE of " + roe + "%. Roughly how fast can earnings grow from reinvestment (retention ratio × ROE)?",
        a: [right, "Retention " + (100 - p) + "% × " + roe + "% = " + right + "."],
        d: R.uniq(right, [[k(p * roe / 100) + "%", "Use the share kept, not the share paid out."], [roe + "%", "Only the kept profit is reinvested."], [(100 - p) + "%", "Multiply by the ROE."]]).slice(0, 3) };
    }),
    sc("3.5-44", 3, [
      { s: "A company has borrowed heavily to buy back shares. Its book equity is now −$2 billion; its net income is $8 billion.",
        p: [{ q: "What's its ROE?", a: ["Not meaningful: equity is negative", "Dividing by negative equity gives nonsense."], d: [["−400%", "The number exists but means nothing."], ["Infinite", "It isn't meaningful."]] },
            { q: "Which return is more useful here?", a: ["ROIC, which counts debt as well as equity", "Invested capital stays positive."], d: [["ROE", "It's not meaningful here."], ["Dividend yield", "That's a payout measure, not a return on capital."]] }] }]),
    tf("3.5-45", 3, [
      ["Big acquisitions can lower ROIC, because the price paid (including goodwill) adds to invested capital.", true, "More capital for the profit bought."],
      ["Acquisitions never affect ROIC.", false, "They add capital and profit."]]),
    mc("3.5-46", 3, [
      { q: "A company's ROIC fell from 20% to 12% over five years while its revenue doubled. What's the right question?", a: ["Is its new investment earning less than its old business?", "Growth bought at lower returns."],
        d: [["None: revenue doubled", "Returns fell."], ["Why its share count fell", "That doesn't explain ROIC."]] }]),
    gen("3.5-47", 3, function (R) {
      var c = R.pick([[20, 10, 1, 2], [15, 5, 1.5, 2], [24, 8, 1, 3], [30, 10, 1.5, 2], [12, 4, 2, 1.5], [18, 6, 1, 3]]), roe = c[0], nm = c[1], t = c[2], em = c[3], right = em + "×";
      return { q: "ROE is " + roe + "%, net margin " + nm + "% and asset turnover " + t + "×. Using DuPont (ROE = margin × turnover × assets ÷ equity), what's assets ÷ equity?",
        a: [right, roe + "% ÷ (" + nm + "% × " + t + ") = " + em + "."],
        d: R.uniq(right, [[k(roe / nm) + "×", "Include the asset turnover."], [k(nm * t / roe) + "×", "That's upside down."], [k(em + 1) + "×", "Recompute: ROE ÷ (margin × turnover)."]]).slice(0, 3) };
    }),
    tf("3.5-48", 3, [
      ["Two companies with the same ROE can carry very different risk, depending on how much debt produces it.", true, "Check leverage too."],
      ["The same ROE means the same risk.", false, "Debt can produce it."]]),
    mc("3.5-49", 3, [
      { q: "In January 2026 data, which industry had the highest ROIC of these three?", a: ["Software, at about 29%", "Few physical assets, high margins."],
        d: [["Steel, about 7%", "Heavy plants, cyclical profits."], ["Air transport, about 8%", "Costly planes, thin margins."]] }]),
    gen("3.5-50", 3, function (R) {
      var t = R.pick([20, 25]), ebit = R.int(2, 20) * 20000, nopat = ebit * (1 - t / 100), roic = R.pick([10, 12.5, 20, 25]), ic = nopat * 100 / roic;
      var cash = R.int(1, 5) * 5000, eq = Math.round(ic * 0.6 / 1000) * 1000, debt = ic - eq + cash, right = k(roic) + "%";
      return { q: "Operating profit " + m(R, ebit) + "; tax rate " + t + "%; debt " + m(R, debt) + "; equity " + m(R, eq) + "; cash " + m(R, cash) + ". What's ROIC?",
        a: [right, m(R, ebit) + " × " + (1 - t / 100) + " = " + m(R, nopat) + "; ÷ (debt + equity − cash = " + m(R, ic) + ") = " + right + "."],
        d: R.uniq(right, [[k(ebit / ic * 100) + "%", "Take off the tax first."], [k(nopat / (debt + eq) * 100) + "%", "Subtract the cash from capital."], [k(nopat / eq * 100) + "%", "That's on equity only."]]).slice(0, 3) };
    }),
    tf("3.5-51", 3, [
      ["Using average equity over the year, rather than year-end equity, gives a fairer ROE when equity changed a lot.", true, "Profit was earned all year."],
      ["ROE must always use year-end equity.", false, "Averages are common and often fairer."]])
  ]);
})(window.P0Bank);
