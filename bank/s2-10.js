/* Question bank, skill 2.10: Earnings per share (D44, D53). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Source behind the facts: FASB ASC 260 (basic EPS = income available to common shareholders ÷ weighted average shares;
   diluted EPS adds potential shares). Sunny Cup: net income $60,000 on 60,000 shares; a 5% buyback lifts EPS 5.3%
   (research report). Generators simplify diluted EPS to "if all options became shares". */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function d2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function pc(x) { return (x >= 0 ? "+" : "−") + Math.abs(Math.round(x * 10) / 10) + "%"; }
  B.add("2.10", [
    // ---------- Level 1: Foundation ----------
    gen("2.10-01", 1, function (R) {
      var sh = R.pick([10, 20, 25, 40, 50, 100]) * 1000, e = R.pick([0.5, 1, 1.25, 1.5, 2, 2.5, 3, 4]), ni = sh * e, right = d2(R, e);
      return { q: "Net income is " + m(R, ni) + " and there are " + R.count(sh) + " shares. What's EPS?",
        a: [right, m(R, ni) + " ÷ " + R.count(sh) + " = " + right + "."],
        d: R.uniq(right, [[d2(R, sh / ni), "That's upside down: net income ÷ shares."], [m(R, ni), "That's net income, not per share."], [d2(R, e * 10), "Check the division."]]) };
    }),
    tf("2.10-02", 1, [
      ["EPS is net income divided by the number of shares.", true, "Profit per share."],
      ["EPS is the share price divided by the number of shares.", false, "It's net income per share."]]),
    tf("2.10-03", 1, [
      ["Buying back shares raises EPS if net income is unchanged.", true, "Same profit, fewer shares."],
      ["Buying back shares lowers EPS.", false, "Fewer shares means more profit per share."]]),
    tf("2.10-04", 1, [
      ["Issuing new shares can dilute EPS.", true, "Profit is spread over more shares."],
      ["Issuing new shares always raises EPS.", false, "It spreads profit over more shares."]]),
    mc("2.10-05", 1, [
      { q: "Sunny Cup earns $60,000 with 60,000 shares. What's its EPS?", a: ["$1.00", "$60,000 ÷ 60,000."],
        d: [["$60,000", "That's net income."], ["$0.10", "Check the division."]] }]),
    mc("2.10-06", 1, [
      { q: "EPS rose 8% but net income didn't change. Why?", a: ["The share count fell, probably from a buyback", "Same profit, fewer shares."],
        d: [["Sales rose 8%", "Then net income would likely have changed."], ["The company issued new shares", "That would lower EPS."]] }]),
    tf("2.10-07", 1, [
      ["EPS growth doesn't always mean the business grew.", true, "Buybacks alone can lift it."],
      ["Rising EPS always means rising sales and profit.", false, "Share count changes can move EPS by themselves."]]),
    mc("2.10-08", 1, [
      { q: "What's diluted EPS?", a: ["EPS counting shares that could be created from options and convertibles", "It shows the effect if they became shares."],
        d: [["EPS after taxes", "Both basic and diluted are after tax."], ["EPS in a foreign currency", "It's about potential shares."]] }]),
    tf("2.10-09", 1, [
      ["Diluted EPS is usually equal to or lower than basic EPS.", true, "More potential shares, less profit per share."],
      ["Diluted EPS is always higher than basic EPS.", false, "It's usually equal or lower."]]),
    mc("2.10-10", 1, [
      { q: "A 2-for-1 stock split doubles the number of shares. What happens to EPS?", a: ["It halves, but each holder's slice of profit is unchanged", "Twice the shares, half per share."],
        d: [["It doubles", "More shares means less per share."], ["It stays the same", "The share count doubled."]] }]),
    tf("2.10-11", 1, [
      ["Public companies report EPS on their income statement.", true, "It's one of the most-watched numbers."],
      ["EPS is a secret figure only managers see.", false, "It's reported publicly."]]),
    mc("2.10-12", 1, [
      { q: "The price-to-earnings (P/E) ratio is…", a: ["Share price ÷ EPS", "How much investors pay per dollar of earnings."],
        d: [["EPS ÷ revenue", "That's not P/E."], ["Net income ÷ debt", "That's not P/E."]] }]),
    mc("2.10-13", 1, [
      { q: "A company's net income is flat at $100 million, but it bought back 10% of its shares, so EPS rose about 11%. What does that EPS rise tell you?", a: ["The business didn't grow; the same profit is split over fewer shares", "Buybacks can lift EPS on their own."],
        d: [["Profit grew 11%", "Net income was flat."], ["The company issued new shares", "Issuing shares would lower EPS; this was a buyback."]] }]),
    tf("2.10-14", 1, [
      ["Two companies with the same net income can have very different EPS.", true, "They can have different numbers of shares."],
      ["Companies with the same net income always have the same EPS.", false, "Share counts differ."]]),
    mc("2.10-15", 1, [
      { q: "In earnings season, what number do headlines most often compare with forecasts?", a: ["Earnings per share", "\"Beat\" or \"missed\" usually refers to EPS."],
        d: [["Total assets", "That's a balance sheet figure."], ["The number of employees", "Not the usual headline."]] }]),
    tf("2.10-16", 1, [
      ["EPS uses the average number of shares over the period, not just the count on the last day.", true, "Shares issued mid-year count for part of it."],
      ["EPS always uses the share count on the last day of the year.", false, "It uses a weighted average."]]),

    // ---------- Level 2: Applied ----------
    gen("2.10-20", 2, function (R) {
      var sh = R.pick([50, 60, 80, 100, 200]) * 1000, e = R.pick([1, 2, 2.5, 4, 5]), ni = sh * e, k = R.pick([5, 10, 20, 25]), ns = sh * (1 - k / 100), ne = ni / ns, ch = (ne / e - 1) * 100, right = d2(R, ne) + " (" + pc(ch) + ")";
      return { q: "Net income stays at " + m(R, ni) + ". The company buys back " + k + "% of its " + R.count(sh) + " shares. What's the new EPS?",
        a: [right, m(R, ni) + " ÷ " + R.count(ns) + " = " + d2(R, ne) + ", up " + Math.round(ch * 10) / 10 + "% from " + d2(R, e) + "."],
        d: R.uniq(right, [[d2(R, e * (1 + k / 100)) + " (+" + k + "%)", "Close, but EPS rises by 1 ÷ (1 − " + k + "%) − 1, a bit more than " + k + "%."], [d2(R, e) + " (no change)", "Fewer shares means more profit per share."], [d2(R, e * (1 - k / 100)) + " (−" + k + "%)", "A buyback raises EPS."]]) };
    }),
    gen("2.10-21", 2, function (R) {
      var sh = R.pick([50, 60, 80, 100]) * 1000, e = R.pick([1, 2, 3, 4]), ni = sh * e, k = R.pick([10, 20, 25, 50]), ns = sh * (1 + k / 100), ne = ni / ns, right = d2(R, ne);
      return { q: "Net income is " + m(R, ni) + " on " + R.count(sh) + " shares. The company issues " + k + "% more shares; net income doesn't change. What's the new EPS?",
        a: [right, m(R, ni) + " ÷ " + R.count(ns) + " = " + right + ": diluted."],
        d: R.uniq(right, [[d2(R, e), "The share count rose."], [d2(R, e * (1 + k / 100)), "More shares lowers EPS."], [d2(R, e * (1 - k / 100)), "Close: divide by the new share count, " + R.count(ns) + "."]]) };
    }),
    gen("2.10-22", 2, function (R) {
      var e = R.pick([2, 3, 4, 6, 8, 12]), n = R.pick([2, 3, 4]), right = d2(R, e / n);
      return { q: "EPS is " + d2(R, e) + ". The company does a " + n + "-for-1 stock split. What's EPS after the split?",
        a: [right, n + " times the shares, so EPS ÷ " + n + ". Each holder's share of profit is unchanged."],
        d: R.uniq(right, [[d2(R, e * n), "More shares means less EPS per share."], [d2(R, e), "The share count changed."], [d2(R, e - n), "Divide; don't subtract."]]) };
    }),
    gen("2.10-23", 2, function (R) {
      var e = R.pick([1, 2, 2.5, 4, 5]), pe = R.pick([8, 10, 12, 15, 20, 25, 30]), px = e * pe, right = String(pe);
      return { q: "A share costs " + d2(R, px) + " and EPS is " + d2(R, e) + ". What's the P/E ratio?",
        a: [right, d2(R, px) + " ÷ " + d2(R, e) + " = " + pe + ": investors pay " + pe + " dollars per dollar of yearly earnings."],
        d: R.uniq(right, [[String(Math.round(e / px * 1000) / 1000), "That's upside down: price ÷ EPS."], [String(pe * 2), "Check the division."], [String(Math.round(px + e)), "Divide; don't add."]]) };
    }),
    tf("2.10-24", 2, [
      ["A company can raise EPS by borrowing money to buy back shares, while taking on more risk.", true, "Higher EPS, higher debt."],
      ["Borrowing to buy back shares has no effect on risk.", false, "It adds debt and interest."]]),
    sc("2.10-25", 2, [
      { s: "Sunny Cup: net income $60,000, 60,000 shares, EPS $1.00.",
        p: [{ q: "It buys back 5% of its shares (3,000). What's EPS now?", a: ["About $1.053", "$60,000 ÷ 57,000."], d: [["$0.95", "Fewer shares raises EPS; it doesn't lower it."], ["$1.00", "Fewer shares raises EPS."]] },
            { q: "By how much did EPS rise?", a: ["About 5.3%", "1 ÷ 0.95 − 1."], d: [["Exactly 5%", "Dividing by 95% lifts EPS a bit more than 5%."], ["0%", "EPS rose."]] },
            { q: "Did the business sell more coffee?", a: ["No: profit is unchanged", "EPS grew from the share count alone."], d: [["Yes, 5.3% more", "Net income didn't change."], ["Yes, 5% more", "Net income didn't change."]] }] }]),
    mc("2.10-26", 2, [
      { q: "Company A's EPS grew 10% from higher profit. Company B's EPS grew 10% from buybacks with flat profit. Which grew its business?", a: ["Company A", "Its profit grew."],
        d: [["Company B", "Its profit was flat."], ["Both equally", "Only A's profit grew."]] }]),
    tf("2.10-27", 2, [
      ["Preferred dividends are subtracted from net income before calculating EPS for common shares.", true, "Preferred holders come first."],
      ["Preferred dividends are added to net income in EPS.", false, "They're subtracted."]]),
    mc("2.10-28", 2, [
      { q: "A tech company pays its staff largely in new shares every year. What happens to EPS over time?", a: ["The growing share count dilutes EPS unless profit grows faster", "Stock-based pay is a real cost to shareholders."],
        d: [["Nothing: shares aren't cash", "More shares means less profit per share."], ["EPS automatically rises", "Dilution pushes it down."]] }]),
    tf("2.10-29", 2, [
      ["A reverse stock split reduces the number of shares and raises EPS by the same factor.", true, "1-for-10 means a tenth of the shares and 10× the EPS."],
      ["A reverse split changes the company's total profit.", false, "It only changes the number of shares."]]),
    gen("2.10-30", 2, function (R) {
      var ni0 = R.int(50, 150) * 1000, sh0 = R.pick([50, 100]) * 1000, g = R.pick([5, 10, 15, 20]), s = R.pick([-10, -5, 5, 10]);
      var ni1 = ni0 * (1 + g / 100), sh1 = sh0 * (1 + s / 100), e0 = ni0 / sh0, e1 = ni1 / sh1, ch = (e1 / e0 - 1) * 100, right = pc(ch);
      return { q: "Net income grows " + g + "% and the share count changes by " + (s > 0 ? "+" : "−") + Math.abs(s) + "%. By about how much does EPS change?",
        a: [right, "(1 + " + g + "%) ÷ (1 " + (s > 0 ? "+ " : "− ") + Math.abs(s) + "%) − 1 ≈ " + right + "."],
        d: R.uniq(right, [[pc(g), "The share count changed too."], [pc(g + s), "More shares lowers EPS; fewer raises it."], [pc(-s), "Net income changed too."]]) };
    }),
    tf("2.10-31", 2, [
      ["A one-off gain can lift EPS for a year without improving the ongoing business.", true, "Analysts look for repeatable earnings."],
      ["Any rise in EPS reflects a lasting improvement.", false, "One-offs and buybacks can lift it too."]]),
    mc("2.10-32", 2, [
      { q: "Why might a company prefer buybacks to dividends for returning cash?", a: ["They lift EPS and give shareholders a choice whether to sell", "There can be tax and flexibility reasons too."],
        d: [["Because buybacks are free", "They use cash."], ["Because dividends are illegal", "Both are common."]] }]),
    tf("2.10-33", 2, [
      ["If a company issues shares to buy another company, EPS can fall even if total profit rises.", true, "If profit rises less than the share count."],
      ["Issuing shares for an acquisition always raises EPS.", false, "It depends on how much profit comes with it."]]),
    mc("2.10-34", 2, [
      { q: "A company has EPS of $3 and a share price of $60. What's its P/E?", a: ["20", "$60 ÷ $3."],
        d: [["180", "Divide; don't multiply."], ["0.05", "That's upside down."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("2.10-40", 3, function (R) {
      var s0 = R.pick([80, 100, 120]) * 1000, x = R.pick([20, 40, 60]) * 1000, mon = R.pick([3, 6, 9]), w = s0 + x * (12 - mon) / 12, ni = R.pick([120, 180, 240]) * 1000, right = d2(R, ni / w);
      return { q: "A company starts the year with " + R.count(s0) + " shares and issues " + R.count(x) + " more after " + mon + " months. Net income is " + m(R, ni) + ". What's basic EPS (using the weighted average shares)?",
        a: [right, "Weighted shares = " + R.count(s0) + " + " + R.count(x) + " × " + (12 - mon) + "/12 = " + R.count(w) + "; " + m(R, ni) + " ÷ " + R.count(w) + " = " + right + "."],
        d: R.uniq(right, [[d2(R, ni / (s0 + x)), "That uses the year-end count; weight the new shares by time outstanding."], [d2(R, ni / s0), "The new shares count for part of the year."], [d2(R, ni / (s0 + x / 2)), "Weight by the months they were outstanding: " + (12 - mon) + " of 12."]]) };
    }),
    gen("2.10-41", 3, function (R) {
      var sh = R.pick([100, 200]) * 1000, opt = R.pick([5, 10, 20]) * 1000, ni = R.pick([150, 200, 300, 400]) * 1000, b = ni / sh, dl = ni / (sh + opt), right = d2(R, dl);
      return { q: "Net income " + m(R, ni) + "; " + R.count(sh) + " shares; options that could become " + R.count(opt) + " more shares. If all became shares, what's diluted EPS (simplified)?",
        a: [right, m(R, ni) + " ÷ " + R.count(sh + opt) + " = " + right + ", versus basic " + d2(R, b) + "."],
        d: R.uniq(right, [[d2(R, b), "That's basic EPS."], [d2(R, ni / (sh - opt)), "Options add shares; they don't remove them."], [d2(R, b + dl), "Pick one: diluted EPS uses the larger share count."]]) };
    }),
    gen("2.10-42", 3, function (R) {
      var ni = R.pick([100, 200, 300]) * 1000, pref = R.pick([10, 20, 30]) * 1000, sh = R.pick([50, 100]) * 1000, right = d2(R, (ni - pref) / sh);
      return { q: "Net income is " + m(R, ni) + ", preferred dividends are " + m(R, pref) + " and there are " + R.count(sh) + " common shares. What's basic EPS?",
        a: [right, "(" + m(R, ni) + " − " + m(R, pref) + ") ÷ " + R.count(sh) + " = " + right + "."],
        d: R.uniq(right, [[d2(R, ni / sh), "Take the preferred dividends off first."], [d2(R, (ni + pref) / sh), "Preferred dividends are subtracted."], [d2(R, pref / sh), "That's the preferred dividend per share."]]) };
    }),
    tf("2.10-43", 3, [
      ["When options are counted in diluted EPS, the \"treasury stock method\" assumes the cash paid to exercise them buys back some shares.", true, "So only the net new shares dilute EPS."],
      ["Diluted EPS assumes options create shares with no cash coming in.", false, "The treasury stock method allows for the exercise cash."]]),
    mc("2.10-44", 3, [
      { q: "A company's EPS has grown 12% a year for five years, but net income only 4% a year. What's driving the difference?", a: ["A shrinking share count, probably from steady buybacks", "About 8% a year of the growth comes from fewer shares."],
        d: [["Rising sales", "Sales would show up in net income."], ["Higher dividends", "Dividends don't change EPS."]] }]),
    sc("2.10-45", 3, [
      { s: "Company X earns $100m on 50m shares. It borrows $500m at 6% (25% tax rate) to buy back 10m shares at $50.",
        p: [{ q: "After-tax interest cost per year?", a: ["$22.5m", "$500m × 6% = $30m; × (1 − 25%) = $22.5m."], d: [["$30m", "Interest is tax-deductible: take tax off."], ["$500m", "That's the loan, not the interest."]] },
            { q: "New EPS?", a: ["About $1.94", "($100m − $22.5m) ÷ 40m shares."], d: [["$2.00", "That's the old EPS; net income and shares both changed."], ["$2.50", "Interest reduces net income."]] },
            { q: "What's the catch?", a: ["EPS fell slightly and the company now carries $500m of debt", "Buybacks with debt don't always raise EPS, and they add risk."], d: [["None: buybacks always raise EPS", "Here the interest cost outweighed the share reduction."], ["The company's sales fell", "Sales weren't involved."]] }] }]),
    tf("2.10-46", 3, [
      ["A debt-funded buyback raises EPS only if the after-tax interest cost is less than the earnings on the shares retired.", true, "Compare the earnings yield with the after-tax cost of debt."],
      ["Debt-funded buybacks raise EPS whatever the interest rate.", false, "High interest can lower EPS."]]),
    mc("2.10-47", 3, [
      { q: "An analyst prefers \"EPS before buyback effects\" when judging a CEO paid on EPS growth. Why?", a: ["Buybacks can hit EPS targets without the business improving", "Pay tied to EPS can reward share-count engineering."],
        d: [["Because buybacks are illegal", "They're legal."], ["Because EPS can't change", "It changes with profit and share count."]] }]),
    tf("2.10-48", 3, [
      ["Adjusted EPS, which leaves out some costs, is often higher than GAAP EPS.", true, "Next lesson: non-GAAP numbers."],
      ["Adjusted EPS must always equal GAAP EPS.", false, "Adjusted figures leave out some costs."]]),
    mc("2.10-49", 3, [
      { q: "Earnings yield is the inverse of P/E (EPS ÷ price). A P/E of 25 means an earnings yield of…", a: ["4%", "1 ÷ 25."],
        d: [["25%", "That's the P/E as a percentage, not its inverse."], ["0.25%", "Check: 1 ÷ 25 = 0.04."]] }]),
    tf("2.10-50", 3, [
      ["Net losses give negative EPS, and in that case options are left out of diluted EPS because they would make the loss per share smaller.", true, "Anti-dilutive shares aren't counted."],
      ["Diluted EPS always counts every option, even when a company makes a loss.", false, "Anti-dilutive options are excluded."]]),
    mc("2.10-51", 3, [
      { q: "Which pair tells you most about the quality of EPS growth?", a: ["Net income growth and the change in share count", "Together they show how much is real business growth."],
        d: [["EPS and the CEO's age", "Not relevant."], ["Revenue and the logo", "Not relevant."]] }])
  ]);
})(window.P0Bank);
