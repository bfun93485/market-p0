/* Question bank, skill 3.3: Enterprise value (D44, D56). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   EV = market cap + debt − cash (in full: + preferred stock + minority interest; many analysts also add lease
   liabilities). EV covers lenders and owners, so it pairs with before-interest profit (EBITDA, EBIT) or sales; market
   cap pairs with net income (P/E). Sunny Cup, if its 60,000 shares sold at $15: market cap $900,000 + loan $200,000 −
   cash $140,000 = EV $960,000; EBITDA $140,000, revenue $500,000. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function bm(R, x) { return R.big(x * 1e6); }        // x in $ millions
  function sbm(R, x) { return (x < 0 ? "−" : "") + bm(R, Math.abs(x)); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("3.3", [
    // ---------- Level 1: Foundation ----------
    gen("3.3-01", 1, function (R) {
      var cap = R.int(5, 90) * 10, debt = R.int(2, 40) * 10, cash = R.int(1, 3) * 5, ev = cap + debt - cash, right = bm(R, ev);
      return { q: "Market cap is " + bm(R, cap) + ", debt is " + bm(R, debt) + " and cash is " + bm(R, cash) + ". What's enterprise value?",
        a: [right, bm(R, cap) + " + " + bm(R, debt) + " − " + bm(R, cash) + " = " + right + "."],
        d: R.uniq(right, [[bm(R, cap + debt + cash), "Cash is subtracted, not added."], [sbm(R, cap - debt + cash), "Debt is added; cash is subtracted."], [bm(R, cap), "That's market cap only."], [bm(R, cap + debt), "Subtract the cash too."]]).slice(0, 3) };
    }),
    tf("3.3-02", 1, [
      ["Enterprise value = market cap + debt − cash.", true, "The price of the whole business."],
      ["Enterprise value = market cap − debt + cash.", false, "It's the other way round: add debt, subtract cash."]]),
    mc("3.3-03", 1, [
      { q: "Why is cash subtracted when working out enterprise value?", a: ["A buyer gets the company's cash, which offsets part of the price", "It's money that comes with the business."],
        d: [["Cash is a debt", "Cash is an asset."], ["Cash doesn't count as an asset", "It's the most liquid asset there is."]] }]),
    tf("3.3-04", 1, [
      ["Market cap is the value of the shares only.", true, "Price × number of shares."],
      ["Market cap includes the company's debt.", false, "Debt is added only in enterprise value."]]),
    mc("3.3-05", 1, [
      { q: "Which number shows what a buyer would pay for the whole business, debt included?", a: ["Enterprise value", "Market cap + debt − cash."],
        d: [["Market cap", "That's the shares only."], ["Revenue", "That's sales, not a price."]] }]),
    tf("3.3-06", 1, [
      ["Two companies with the same market cap can have different enterprise values.", true, "If their debt or cash differ."],
      ["The same market cap always means the same enterprise value.", false, "Debt and cash can differ."]]),
    mc("3.3-07", 1, [
      { q: "EV/EBITDA compares…", a: ["The value of the whole business with its profit before interest, tax, depreciation and amortization", "Both sides belong to lenders and owners."],
        d: [["The share price with earnings per share", "That's P/E."], ["Debt with equity", "That's debt-to-equity."]] }]),
    tf("3.3-08", 1, [
      ["A company with more cash than debt has an enterprise value below its market cap.", true, "Its net cash is subtracted."],
      ["Enterprise value is always bigger than market cap.", false, "Not if cash exceeds debt."]]),
    mc("3.3-09", 1, [
      { q: "A house costs $250,000. You also take over its $150,000 mortgage, and keep $10,000 of cash left inside. What did it really cost?", a: ["$390,000", "$250,000 + $150,000 − $10,000."],
        d: [["$250,000", "You also took on the mortgage."], ["$410,000", "The cash you keep lowers the cost."]] }]),
    tf("3.3-10", 1, [
      ["EV/sales can be used for companies that don't make a profit yet.", true, "Sales can be positive when profit isn't."],
      ["EV/sales needs the company to make a profit.", false, "It uses sales, not profit."]]),
    mc("3.3-11", 1, [
      { q: "Which profit measure pairs with market cap, as in the P/E ratio?", a: ["Net income", "It's what's left for shareholders after interest."],
        d: [["EBITDA", "That's before interest, so it pairs with EV."], ["Operating profit (EBIT)", "That's before interest, so it pairs with EV."]] }]),
    mc("3.3-12", 1, [
      { q: "Which is the misconception?", a: ["\"Market cap is the price of the whole company.\"", "A buyer also takes on the debt and gets the cash."],
        d: [["\"Enterprise value adds debt and subtracts cash.\"", "That's true."], ["\"EV pairs with profit before interest.\"", "That's true."]] }]),
    tf("3.3-13", 1, [
      ["Net debt means debt minus cash.", true, "EV = market cap + net debt."],
      ["Net debt means debt plus cash.", false, "It's debt minus cash."]]),
    gen("3.3-14", 1, function (R) {
      var debt = R.int(1, 60) * 10, cash = R.int(1, 60) * 10, n = 0;
      while (debt === cash && n++ < 20) cash = R.int(1, 60) * 10;
      var nd = debt - cash, right = nd >= 0 ? bm(R, nd) : "−" + bm(R, -nd) + " (net cash)";
      return { q: "A company has debt of " + bm(R, debt) + " and cash of " + bm(R, cash) + ". What's its net debt?",
        a: [right, bm(R, debt) + " − " + bm(R, cash) + (nd >= 0 ? " = " + right + "." : ": more cash than debt, so net cash of " + bm(R, -nd) + ".")],
        d: R.uniq(right, [[bm(R, debt + cash), "Net debt subtracts cash."], [nd >= 0 ? "−" + bm(R, nd) + " (net cash)" : bm(R, -nd), "Check the sign: debt − cash."], [bm(R, debt), "That's debt before cash."]]).slice(0, 3) };
    }),
    tf("3.3-15", 1, [
      ["Strictly, preferred shares and other outside claims are added to enterprise value too.", true, "They're claims on the business ahead of common shareholders."],
      ["Preferred shares are subtracted from enterprise value.", false, "They're added, like debt."]]),
    mc("3.3-16", 1, [
      { q: "A buyer pays $1 billion for all the shares of a company that has $400 million of debt and $100 million of cash. What did the business really cost?", a: ["$1.3 billion", "$1 billion + $400 million − $100 million."],
        d: [["$1 billion", "The buyer also takes on the debt."], ["$1.5 billion", "The cash the buyer gets lowers the cost."]] }]),

    // ---------- Level 2: Applied ----------
    gen("3.3-20", 2, function (R) {
      var e = R.int(5, 60) * 10, mult = R.pick([4, 5, 6, 7.5, 8, 10, 12]), ev = e * mult, right = k(mult) + "×";
      return { q: "Enterprise value is " + bm(R, ev) + " and EBITDA is " + bm(R, e) + ". What's EV/EBITDA?",
        a: [right, bm(R, ev) + " ÷ " + bm(R, e) + " = " + right + "."],
        d: R.uniq(right, [[R.pct(100 / mult), "That's upside down."], [k(mult * 2) + "×", "Check the division."], [k(mult + 3) + "×", "Check the division."]]).slice(0, 3) };
    }),
    sc("3.3-21", 2, [
      { s: "Suppose Sunny Cup's 60,000 shares sold at $15. It has a $200,000 loan and $140,000 of cash. Its EBITDA is $140,000 and its revenue $500,000.",
        p: [{ q: "What's its market cap?", a: ["$900,000", "60,000 × $15."], d: [["$960,000", "That's enterprise value."], ["$60,000", "That's the share count, in dollars."]] },
            { q: "What's its enterprise value?", a: ["$960,000", "$900,000 + $200,000 − $140,000."], d: [["$1,240,000", "Cash is subtracted, not added."], ["$900,000", "That's market cap only."]] },
            { q: "About what's its EV/EBITDA?", a: ["6.9×", "$960,000 ÷ $140,000."], d: [["1.9×", "That's EV/sales: $960,000 ÷ $500,000."], ["15×", "That's the P/E."]] }] }]),
    tf("3.3-22", 2, [
      ["Market cap ÷ EBITDA makes a heavily indebted company look cheaper than it is.", true, "It leaves the debt out of the price."],
      ["Market cap ÷ EBITDA is the same as EV/EBITDA.", false, "Only if the company has no debt and no cash."]]),
    gen("3.3-23", 2, function (R) {
      var aHigher = Math.random() < 0.5, cap = R.int(10, 80) * 10, dLo = R.int(0, 10) * 10, dHi = dLo + R.int(5, 40) * 10, cA = R.int(1, 10) * 5, cB = R.int(1, 10) * 5;
      var dA = aHigher ? dHi : dLo, dB = aHigher ? dLo : dHi, evA = cap + dA - cA, evB = cap + dB - cB, n = 0;
      while ((evA > evB) !== aHigher && n++ < 50) { cA = R.int(1, 10) * 5; cB = R.int(1, 10) * 5; evA = cap + dA - cA; evB = cap + dB - cB; }
      if (evA === evB) { cA += 5; evA -= 5; }
      aHigher = evA > evB;
      var right = aHigher ? "Company A" : "Company B", why = "EV: A " + bm(R, evA) + ", B " + bm(R, evB) + ".";
      return { q: "Both companies have a market cap of " + bm(R, cap) + ". Company A: debt " + bm(R, dA) + ", cash " + bm(R, cA) + ". Company B: debt " + bm(R, dB) + ", cash " + bm(R, cB) + ". Which has the higher enterprise value?",
        a: [right, why], d: [[aHigher ? "Company B" : "Company A", why], ["Neither: their market caps match", "Debt and cash make the difference."]] };
    }),
    mc("3.3-24", 2, [
      { q: "Company X trades at 6× EV/EBITDA; Company Y, in the same industry, at 12×. Which looks cheaper for its whole business?", a: ["Company X", "Half the price per $1 of EBITDA."],
        d: [["Company Y", "It costs twice as much per $1 of EBITDA."], ["You can't compare EV/EBITDA within an industry", "That's exactly where it's most useful."]] }]),
    tf("3.3-25", 2, [
      ["EV/EBITDA compares companies with different amounts of debt more fairly than P/E does.", true, "It puts all funders on both sides of the ratio."],
      ["P/E removes the effect of debt better than EV/EBITDA does.", false, "P/E is after interest, so debt affects it."]]),
    gen("3.3-26", 2, function (R) {
      var s = R.int(5, 80) * 10, mult = R.pick([0.5, 1, 1.5, 2, 3, 4, 6]), ev = s * mult, right = k(mult) + "×";
      return { q: "Enterprise value is " + bm(R, ev) + " and yearly sales are " + bm(R, s) + ". What's EV/sales?",
        a: [right, bm(R, ev) + " ÷ " + bm(R, s) + " = " + right + "."],
        d: R.uniq(right, [[k(1 / mult) + "×", "That's upside down."], [k(mult * 10) + "×", "Check the division."], [k(mult + 1) + "×", "Check the division."]]).slice(0, 3) };
    }),
    mc("3.3-27", 2, [
      { q: "A company borrows $100 million and keeps it all as cash. All else equal, what happens to its enterprise value?", a: ["Nothing: debt and cash both rise by $100 million", "They cancel out."],
        d: [["It rises $100 million", "The new cash offsets the new debt."], ["It falls $100 million", "Debt rose too."]] }]),
    tf("3.3-28", 2, [
      ["If a company uses cash to repay debt, its enterprise value doesn't change, all else equal.", true, "Debt and cash fall together."],
      ["Repaying debt with cash cuts enterprise value.", false, "Debt falls, but so does cash."]]),
    mc("3.3-29", 2, [
      { q: "Why add debt but subtract cash?", a: ["Debt is a claim a buyer must honour; cash is money the buyer gets", "One adds to the cost, the other reduces it."],
        d: [["Both are always added", "Cash reduces the real cost."], ["It's an arbitrary accounting rule", "It follows what a buyer actually pays and gets."]] }]),
    gen("3.3-30", 2, function (R) {
      var sh = R.pick([10, 20, 25, 40, 50, 100]), px = R.pick([5, 8, 10, 12, 15, 20, 30]), debt = R.int(4, 30) * 10, cash = R.int(1, 3) * 10;
      var cap = sh * px, ev = cap + debt - cash, right = bm(R, ev);
      return { q: R.count(sh * 1e6) + " shares trade at $" + px + ". The company has debt of " + bm(R, debt) + " and cash of " + bm(R, cash) + ". What's its enterprise value?",
        a: [right, "Market cap " + bm(R, cap) + " + " + bm(R, debt) + " − " + bm(R, cash) + " = " + right + "."],
        d: R.uniq(right, [[bm(R, cap), "That's market cap only."], [bm(R, cap + debt + cash), "Cash is subtracted."], [sbm(R, cap - debt + cash), "Debt is added, cash subtracted."], [bm(R, cap + debt), "Subtract the cash too."]]).slice(0, 3) };
    }),
    tf("3.3-31", 2, [
      ["Enterprise value is sometimes described as a company's theoretical takeover price.", true, "What a buyer of the whole business would pay, debt and cash included."],
      ["Enterprise value ignores the company's debt.", false, "It adds the debt."]]),
    mc("3.3-32", 2, [
      { q: "Which kind of company has an enterprise value below its market cap?", a: ["One with more cash than debt", "Net cash is subtracted."],
        d: [["One with more debt than cash", "Then EV is above market cap."], ["Every company", "Only those with net cash."]] }]),
    tf("3.3-33", 2, [
      ["P/E pairs with market cap because net income is what's left for shareholders after interest.", true, "Both sides belong to shareholders."],
      ["P/E pairs with enterprise value because net income belongs to lenders.", false, "Net income is after interest, for shareholders."]]),
    sc("3.3-34", 2, [
      { s: "Two shops each have a $1 million market cap. Shop 1: no debt, $0.2 million of cash, EBITDA $0.4 million. Shop 2: $2 million of debt, no cash, EBITDA $0.6 million.",
        p: [{ q: "What's Shop 1's enterprise value?", a: ["$0.8 million", "$1m + $0 − $0.2m."], d: [["$1.2 million", "Cash is subtracted."], ["$1 million", "That's market cap only."]] },
            { q: "What's Shop 2's enterprise value?", a: ["$3 million", "$1m + $2m − $0."], d: [["$1 million", "A buyer takes on the $2 million of debt."], ["$2 million", "Add the market cap too."]] },
            { q: "Which is cheaper on EV/EBITDA?", a: ["Shop 1: 2× against 5×", "$0.8m ÷ $0.4m and $3m ÷ $0.6m."], d: [["Shop 2", "Its debt makes it far more expensive."], ["They're the same: same market cap", "Debt and cash change the picture."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.3-40", 3, function (R) {
      var e = R.int(5, 30) * 10, mult = R.pick([5, 6, 7, 8, 10]), nd = R.int(1, 20) * 10, sh = R.pick([10, 20, 25, 50]);
      var ev = e * mult, eq = ev - nd, n = 0;
      while (eq <= 0 && n++ < 20) { nd = R.int(1, 10) * 10; eq = ev - nd; }
      var px = Math.round(eq / sh * 100) / 100, right = R.money(px, 2);
      return { q: "Similar companies trade at " + mult + "× EV/EBITDA. Your company's EBITDA is " + bm(R, e) + ", its net debt " + bm(R, nd) + ", and it has " + R.count(sh * 1e6) + " shares. What share price does that imply?",
        a: [right, "EV = " + mult + " × " + bm(R, e) + " = " + bm(R, ev) + "; minus net debt = " + bm(R, eq) + " for the shares; ÷ " + R.count(sh * 1e6) + " = " + right + "."],
        d: R.uniq(right, [[R.money(Math.round(ev / sh * 100) / 100, 2), "That forgets to take off the net debt."], [R.money(Math.round((ev + nd) / sh * 100) / 100, 2), "Net debt is subtracted to get to the shares' value."], [R.money(Math.round(e / sh * 100) / 100, 2), "Apply the multiple first."]]).slice(0, 3) };
    }),
    mc("3.3-41", 3, [
      { q: "Why do takeover bids often focus on EV/EBITDA rather than P/E?", a: ["The buyer takes on the debt, so it values the whole business", "EV is what a buyer really pays."],
        d: [["P/E can't be used in takeovers", "It can; it just leaves out the debt."], ["EBITDA is cash", "It isn't cash (lesson 2.9)."]] }]),
    tf("3.3-42", 3, [
      ["Many analysts treat lease obligations like debt when they work out enterprise value.", true, "Long leases are similar to borrowing to buy the asset."],
      ["Leases can never affect enterprise value.", false, "Many analysts add lease liabilities."]]),
    gen("3.3-43", 3, function (R) {
      var cap = R.int(10, 90) * 10, debt = R.int(1, 30) * 10, pref = R.int(1, 10) * 5, cash = R.int(1, 15) * 5, ev = cap + debt + pref - cash, right = bm(R, ev);
      return { q: "Market cap " + bm(R, cap) + "; debt " + bm(R, debt) + "; preferred shares " + bm(R, pref) + "; cash " + bm(R, cash) + ". What's enterprise value?",
        a: [right, "Add debt and preferred shares, subtract cash: " + right + "."],
        d: R.uniq(right, [[bm(R, cap + debt - cash), "Preferred shares are a claim too: add them."], [bm(R, cap + debt - pref - cash), "Preferred shares are added, not subtracted."], [bm(R, cap + debt + pref + cash), "Cash is subtracted."]]).slice(0, 3) };
    }),
    sc("3.3-44", 3, [
      { s: "Kestrel Air: 100 million shares at $20. Debt $1.5 billion, cash $300 million, EBITDA $600 million.",
        p: [{ q: "What's its enterprise value?", a: ["$3.2 billion", "$2 billion + $1.5 billion − $0.3 billion."], d: [["$2 billion", "That's market cap only."], ["$3.8 billion", "Cash is subtracted."]] },
            { q: "About what's EV/EBITDA?", a: ["5.3×", "$3.2 billion ÷ $0.6 billion."], d: [["3.3×", "That's market cap ÷ EBITDA."], ["18.8%", "That's upside down."]] },
            { q: "A buyer offers $25 a share. What enterprise value does the offer imply?", a: ["$3.7 billion", "$2.5 billion + $1.5 billion − $0.3 billion."], d: [["$2.5 billion", "That's the shares only."], ["$3.2 billion", "That's at $20 a share."]] }] }]),
    tf("3.3-45", 3, [
      ["Two companies with the same EV/EBITDA can have very different free cash flow.", true, "Capex, working capital and tax differ."],
      ["The same EV/EBITDA means the same free cash flow.", false, "EBITDA leaves out capex and more."]]),
    mc("3.3-46", 3, [
      { q: "A company trades at 8× EV/EBITDA but spends almost all its EBITDA on new equipment every year. What's the risk in calling it cheap?", a: ["EBITDA ignores capex, so little cash may be left for lenders and owners", "Check free cash flow too."],
        d: [["None: EV/EBITDA already includes capex", "It doesn't."], ["EV/EBITDA can't be calculated for it", "It can; it just flatters."]] }]),
    gen("3.3-47", 3, function (R) {
      var aWins = Math.random() < 0.5, mW = R.pick([4, 5, 6, 7]), mL = R.pick([9, 10, 12, 14]), eA = R.int(5, 40) * 10, eB = R.int(5, 40) * 10;
      var mA = aWins ? mW : mL, mB = aWins ? mL : mW, right = aWins ? "Company A" : "Company B", why = "EV/EBITDA: A " + mA + "×, B " + mB + "×.";
      return { q: "Company A: EV " + bm(R, eA * mA) + ", EBITDA " + bm(R, eA) + ". Company B: EV " + bm(R, eB * mB) + ", EBITDA " + bm(R, eB) + ". Which is cheaper for its whole business?",
        a: [right, why], d: [[aWins ? "Company B" : "Company A", why + " Lower is cheaper."], ["The one with the smaller EV", "Size isn't price: compare EV with EBITDA."]] };
    }),
    tf("3.3-48", 3, [
      ["Enterprise value can be negative if a company holds more cash than its market cap plus debt.", true, "Rare, but it happens to cash-rich, unloved companies."],
      ["Enterprise value can never be negative.", false, "It can, when cash exceeds market cap plus debt."]]),
    mc("3.3-49", 3, [
      { q: "Which multiple suits comparing two airlines with very different amounts of debt?", a: ["EV/EBITDA", "It includes each airline's debt."],
        d: [["P/E", "It's after interest, so debt distorts it."], ["Share price", "Price alone ignores both size and debt."]] }]),
    mc("3.3-50", 3, [
      { q: "A company has more debt than cash. Its share price falls 20% while its debt and cash stay the same. What happens to its enterprise value?", a: ["It falls by less than 20%", "Only the market-cap part fell; the debt didn't."],
        d: [["It falls exactly 20%", "Debt and cash didn't change."], ["It rises", "Market cap fell, so EV fell."]] }]),
    tf("3.3-51", 3, [
      ["Minority interests, the parts of subsidiaries owned by outsiders, are usually added in enterprise value.", true, "Because EBITDA includes those subsidiaries in full."],
      ["Minority interests are always subtracted from enterprise value.", false, "They're usually added."]])
  ]);
})(window.P0Bank);
