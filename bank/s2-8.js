/* Question bank, skill 2.8: How the three statements link (D44, D52). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sunny Cup Coffee's year one (in $ thousands) matches the research report's hand-checked model: revenue 500, gross profit
   350, D&A 50, EBIT 90, interest 10, tax 20, net income 60; working capital up 10; operating cash flow 100; capex 250; loan
   200 and owners' 90; cash 140; assets 390 = liabilities 240 + equity 150. Source for the classifications: FASB ASC 230. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function sm(R, x) { return (x < 0 ? "−" : "+") + m(R, Math.abs(x)); }
  // What changes right away when each event happens
  var EVENTS = [
    { t: "borrows $X from a bank", a: "Cash flow (financing +$X) and balance sheet (cash +$X, debt +$X); no change to profit yet" },
    { t: "buys a $X machine with cash", a: "Cash flow (investing −$X) and balance sheet (cash −$X, machine +$X); no change to profit yet" },
    { t: "records $X of depreciation", a: "Income statement (profit down), cash flow (added back) and balance sheet (machine's value −$X)" },
    { t: "pays a $X dividend", a: "Cash flow (financing −$X) and balance sheet (cash −$X, retained earnings −$X); not an expense" },
    { t: "repays $X of a loan", a: "Cash flow (financing −$X) and balance sheet (cash −$X, debt −$X); repaying isn't an expense" },
    { t: "sells new shares for $X", a: "Cash flow (financing +$X) and balance sheet (cash +$X, equity +$X); not revenue" }
  ];
  B.add("2.8", [
    // ---------- Level 1: Foundation ----------
    gen("2.8-01", 1, function (R) {
      var ni = R.int(5, 50) * 1000, div = R.int(0, 4) * 1000, right = m(R, ni - div);
      return { q: "Net income is " + m(R, ni) + " and the company pays " + m(R, div) + " in dividends. How much do retained earnings rise?",
        a: [right, "Net income kept = " + m(R, ni) + " − " + m(R, div) + "."],
        d: R.uniq(right, [[m(R, ni + div), "Dividends paid out reduce what's kept."], [m(R, div), "That's the dividend."], [m(R, ni * 2), "Count net income once."]]) };
    }),
    tf("2.8-02", 1, [
      ["Net income ends the income statement and starts the operating section of the cash flow statement.", true, "It's the first link."],
      ["Net income appears only on the income statement.", false, "It also starts operating cash flow and adds to retained earnings."]]),
    tf("2.8-03", 1, [
      ["Net income kept in the business adds to retained earnings on the balance sheet.", true, "It grows equity."],
      ["Net income kept in the business is added to liabilities.", false, "It adds to equity."]]),
    tf("2.8-04", 1, [
      ["The cash at the end of the cash flow statement matches the cash on the balance sheet.", true, "That's how the statements tie out."],
      ["The cash flow statement's ending cash can differ from the balance sheet's cash.", false, "They must match."]]),
    mc("2.8-05", 1, [
      { q: "A classmate says: \"I'll just read the income statement; the balance sheet and cash flow statement are separate stories.\" What's the problem?", a: ["The three are linked: net income flows into retained earnings and starts the cash flow statement", "Reading one alone misses how they tie together."],
        d: [["None: each statement stands on its own", "They're one connected system."], ["The cash flow statement only matters for banks", "Every company's cash flow statement matters."]] }]),
    mc("2.8-06", 1, [
      { q: "Depreciation touches which statements?", a: ["All three: lower profit, added back in cash flow, lower asset value", "It's one of the five links."],
        d: [["Only the income statement", "It also changes the balance sheet and cash flow."], ["Only the cash flow statement", "It lowers profit and the asset's value too."]] }]),
    tf("2.8-07", 1, [
      ["Capital expenditure is cash out in investing and adds to long-term assets.", true, "Cash becomes equipment."],
      ["Capital expenditure lowers profit in full right away.", false, "It becomes an asset; profit is hit later through depreciation."]]),
    mc("2.8-08", 1, [
      { q: "Operating cash flow +80, investing −120, financing −20. What's the change in cash?", a: ["−60", "80 − 120 − 20."],
        d: [["+220", "Investing and financing were outflows."], ["+80", "Investing and financing count too."]] }]),
    tf("2.8-09", 1, [
      ["Borrowing money is financing cash and adds a liability; its interest is a cost on the income statement.", true, "Debt links all three."],
      ["Borrowing money is revenue on the income statement.", false, "Borrowing is financing, not revenue."]]),
    mc("2.8-10", 1, [
      { q: "Why do analysts check that cash ties out across the statements?", a: ["If it doesn't, there's a mistake in the numbers or the model", "A built-in error check."],
        d: [["Because companies are allowed to make them differ", "They must agree."], ["To find the share price", "It's a consistency check."]] }]),
    tf("2.8-11", 1, [
      ["Changes in receivables, inventory and payables on the balance sheet adjust operating cash flow.", true, "That's the working capital link."],
      ["Working capital has nothing to do with the cash flow statement.", false, "Its changes adjust operating cash flow."]]),
    mc("2.8-12", 1, [
      { q: "Sunny Cup's net income was 60. Where does that 60 show up besides the income statement?", a: ["At the top of operating cash flow and in retained earnings", "One number, three places."],
        d: [["Only in the bank account", "Net income isn't the same as cash."], ["In liabilities", "It adds to equity."]] }]),
    tf("2.8-13", 1, [
      ["Paying a dividend lowers cash and retained earnings but isn't an expense.", true, "It's a return to owners."],
      ["A dividend is an expense that lowers profit.", false, "Dividends come out of profit; they aren't an expense."]]),
    mc("2.8-14", 1, [
      { q: "How many links between the statements does this lesson count?", a: ["Five: net income, depreciation, capex, debt and working capital", "The main ones."],
        d: [["None: they're separate", "They're tightly linked."], ["Only one: net income", "There are several more."]] }]),
    tf("2.8-15", 1, [
      ["Repaying a loan's principal is financing cash, not an expense.", true, "Only the interest is an expense."],
      ["Repaying a loan lowers profit by the full amount repaid.", false, "Only interest is an expense."]]),
    mc("2.8-16", 1, [
      { q: "Sunny Cup's balance sheet: assets 390, liabilities 240. What's equity?", a: ["150", "390 − 240."],
        d: [["630", "Equity is assets minus liabilities."], ["60", "That's net income; equity also includes the owners' 90."]] }]),

    // ---------- Level 2: Applied ----------
    gen("2.8-20", 2, function (R) {
      var e = R.pick(EVENTS), x = R.int(1, 50) * 100, xs = m(R, x), right = e.a.replace(/\$X/g, xs.replace("$", "$"));
      var others = EVENTS.filter(function (o) { return o !== e; }).map(function (o) { return o.a.replace(/\$X/g, xs); });
      var wrongs = R.shuffle(others).slice(0, 2).map(function (s) { return [s, "That describes a different event."]; });
      wrongs.push(["Only the income statement changes", "Think about cash and the balance sheet first."]);
      return { q: "A company " + e.t.replace("$X", xs) + ". What changes right away?", a: [right, "Walk it through: cash, balance sheet, then profit."], d: wrongs };
    }),
    gen("2.8-21", 2, function (R) {
      var b = R.int(1, 30) * 10, o = R.int(1, 30) * 10, i = -R.int(1, 30) * 10, f = R.int(-10, 30) * 10; if (!f) f = 10; var e = b + o + i + f; if (e < 0) { f += -e + 10; e = b + o + i + f; }
      var right = String(e);
      return { q: "Cash at the start of the year: " + b + ". Operating +" + o + ", investing −" + Math.abs(i) + ", financing " + (f < 0 ? "−" : "+") + Math.abs(f) + " (in $ thousands). What cash must the year-end balance sheet show?",
        a: [right, "Start + the three sections = " + e + "."],
        d: R.uniq(right, [[String(o + i + f), "That's the change; add the starting cash."], [String(b + o - i + f), "Investing was an outflow."], [String(b + o), "Investing and financing count too."]]) };
    }),
    gen("2.8-22", 2, function (R) {
      var x = R.pick([10, 20, 50, 100]), t = R.pick([20, 25, 30]), ni = x * (1 - t / 100), c = x * t / 100;
      function f(v) { return R.money(v, v % 1 ? 2 : 0); }
      var right = "Net income −" + f(ni) + ", cash +" + f(c) + ", machine value −" + f(x);
      return { q: "Depreciation rises by " + f(x) + " at a " + t + "% tax rate. Walk it through the three statements.",
        a: [right, "Profit falls by the after-tax cost; cash rises by the tax saved; the asset's book value falls by the full depreciation. Balance sheet: assets −" + f(x - c) + " net (machine −" + f(x) + ", cash +" + f(c) + ") = equity −" + f(ni) + "."],
        d: [["Net income −" + f(x) + ", cash −" + f(x) + ", machine value −" + f(x), "Depreciation uses no cash, and it lowers tax."], ["Net income −" + f(ni) + ", cash −" + f(ni) + ", no change to the machine", "Cash rises by the tax saved; the machine's value falls."], ["Nothing changes until the machine is sold", "Depreciation hits all three statements now."]] };
    }),
    sc("2.8-23", 2, [
      { s: "Sunny Cup's year one (in $ thousands): net income 60; depreciation 50; working capital up 10; roaster bought for 250; loan 200; owners put in 90; cash started at 0.",
        p: [{ q: "Operating cash flow?", a: ["100", "60 + 50 − 10."], d: [["110", "Rising working capital uses cash: subtract 10."], ["60", "Add back depreciation and adjust for working capital."]] },
            { q: "Year-end cash?", a: ["140", "100 − 250 + 200 + 90."], d: [["−150", "That's free cash flow; financing came in too."], ["390", "That's total assets."]] },
            { q: "The roaster's value on the balance sheet?", a: ["200", "250 − 50 of depreciation."], d: [["250", "Depreciation lowers book value."], ["50", "That's the depreciation."]] }] }]),
    tf("2.8-24", 2, [
      ["Buying inventory with cash lowers operating cash flow and raises inventory, without changing profit yet.", true, "Profit changes when the inventory is sold."],
      ["Buying inventory is an expense the moment it's bought.", false, "It's an asset until sold; then it becomes cost of goods sold."]]),
    mc("2.8-25", 2, [
      { q: "A company sells $100 of goods on credit that cost it $60. What happens right away?", a: ["Profit +$40; receivables +$100; inventory −$60; no cash yet", "Cash comes when the customer pays."],
        d: [["Cash +$100", "The customer hasn't paid."], ["Nothing until the customer pays", "Revenue is earned at the sale."]] }]),
    tf("2.8-26", 2, [
      ["Selling new shares adds cash and equity, but it isn't revenue.", true, "Financing, not income."],
      ["Selling new shares is revenue on the income statement.", false, "It's financing cash and equity."]]),
    gen("2.8-27", 2, function (R) {
      var debt = R.pick([100, 200, 400, 500, 1000]) * 1000, r = R.pick([4, 5, 6, 8, 10]), t = R.pick([20, 25]), intr = debt * r / 100, ni = intr * (1 - t / 100), right = m(R, intr);
      return { q: "A company borrows " + m(R, debt) + " at " + r + "% a year. How much interest expense hits the income statement each year?",
        a: [right, m(R, debt) + " × " + r + "% = " + right + ". After " + t + "% tax it lowers net income by " + m(R, ni) + "."],
        d: R.uniq(right, [[m(R, debt), "Borrowing isn't an expense; only the interest is."], [m(R, ni), "That's the after-tax effect on net income."], [m(R, intr * 10), "Check the percentage."]]) };
    }),
    tf("2.8-28", 2, [
      ["If a company's model balance sheet doesn't balance, something is wrong in the links.", true, "Analysts use it as a check."],
      ["A balance sheet that doesn't balance is normal in a model.", false, "It means there's an error to fix."]]),
    mc("2.8-29", 2, [
      { q: "Why are interviewers fond of \"walk me through the three statements\" questions?", a: ["They test whether you understand how the statements connect, not just definitions", "It's a core skill on a desk."],
        d: [["Because they have one right memorized number", "They test reasoning."], ["Because the statements are unrelated", "They're linked."]] }]),
    tf("2.8-30", 2, [
      ["A company that raises cash from a loan and holds it shows cash and debt both rising, with equity unchanged.", true, "Assets and liabilities rise together."],
      ["Borrowing cash raises equity.", false, "Borrowed money is a liability."]]),
    mc("2.8-31", 2, [
      { q: "Sunny Cup's free cash flow was −150 (operating 100 − capex 250), yet cash rose 140. How?", a: ["Financing of 290 (the loan and the owners' money) covered the gap", "−150 + 290 = +140."],
        d: [["Its profit of 60 paid for everything", "Profit alone wasn't enough."], ["Depreciation brought in cash", "Depreciation isn't cash coming in."]] }]),
    tf("2.8-32", 2, [
      ["Retained earnings this year = last year's + net income − dividends.", true, "That's the link between profit and equity."],
      ["Retained earnings = this year's revenue.", false, "They build up from net income minus dividends."]]),
    mc("2.8-33", 2, [
      { q: "A company writes off $20 of inventory that can't be sold. What happens?", a: ["Profit −$20 and inventory −$20; no cash moves now", "The cash left when it was bought."],
        d: [["Cash −$20 today", "No cash moves on a write-off."], ["Nothing", "Profit and the asset both fall."]] }]),
    tf("2.8-34", 2, [
      ["The change in cash on the cash flow statement equals the change in cash between two balance sheets.", true, "That's the tie-out."],
      ["The change in cash equals net income.", false, "It equals the sum of operating, investing and financing."]]),

    // ---------- Level 3: Desk-level ----------
    gen("2.8-40", 3, function (R) {
      var A = R.int(20, 80) * 10, L = R.int(5, Math.floor(A / 10) - 5) * 10, E = A - L, e = R.pick(EVENTS.filter(function (x) { return x.t.indexOf("depreciation") < 0; })), x = R.int(1, 10) * 10;
      var dA = /borrows|sells new shares/.test(e.t) ? x : -x, dL = /borrows/.test(e.t) ? x : /repays/.test(e.t) ? -x : 0, dE = /sells new shares/.test(e.t) ? x : /dividend/.test(e.t) ? -x : 0;
      if (/machine/.test(e.t)) { dA = 0; dL = 0; dE = 0; }
      var right = "Assets " + (A + dA) + " = liabilities " + (L + dL) + " + equity " + (E + dE);
      return { q: "Balance sheet (in $ thousands): assets " + A + " = liabilities " + L + " + equity " + E + ". The company " + e.t.replace("$X", "$" + x + "k") + ". What's the new balance sheet?",
        a: [right, "Both sides move by the same amount (or, for a cash purchase of a machine, assets just swap)."],
        d: R.uniq(right, [["Assets " + (A + x) + " = liabilities " + (L + dL) + " + equity " + (E + dE), "Check which side moves, and by how much."], ["Assets " + A + " = liabilities " + L + " + equity " + E, "Something changed."], ["Assets " + (A + dA) + " = liabilities " + (L + dL + x) + " + equity " + (E + dE - x), "Equity and liabilities don't swap here."]]) };
    }),
    gen("2.8-41", 3, function (R) {
      var b = 140, ni = R.int(6, 12) * 10, d = 50, wc = R.int(-1, 3) * 10, capex = R.int(0, 6) * 10, repay = R.int(0, 5) * 10, div = R.int(0, 3) * 10;
      var e = b + ni + d - wc - capex - repay - div, right = String(e);
      return { q: "Sunny Cup's year two (in $ thousands): starting cash 140; net income " + ni + "; depreciation 50; working capital " + (wc >= 0 ? "up " + wc : "down " + -wc) + "; capex " + capex + "; loan repaid " + repay + "; dividends " + div + ". What's year-end cash?",
        a: [right, "140 + " + ni + " + 50 " + (wc >= 0 ? "− " + wc : "+ " + -wc) + " − " + capex + " − " + repay + " − " + div + " = " + e + "."],
        d: R.uniq(right, [[String(e - b), "That's the change; add the starting 140."], [String(e - d), "Add back the depreciation."], [String(e + 2 * wc), "Rising working capital uses cash."]]) };
    }),
    tf("2.8-42", 3, [
      ["A $10 rise in depreciation at a 25% tax rate lowers net income by $7.50 and raises cash by $2.50.", true, "Less tax paid; depreciation itself uses no cash."],
      ["A $10 rise in depreciation lowers cash by $10.", false, "Depreciation uses no cash; cash rises by the tax saved."]]),
    mc("2.8-43", 3, [
      { q: "A company records a $100 impairment of a factory (25% tax rate, tax-deductible). Walk it through.", a: ["Net income −$75; cash +$25 (less tax); factory value −$100", "Like depreciation, but one-off."],
        d: [["Net income −$100; cash −$100", "It's non-cash and cuts tax."], ["No effect on profit", "It's an expense."]] }]),
    sc("2.8-44", 3, [
      { s: "Sunny Cup's year-one balance sheet (in $ thousands): cash 140, receivables and inventory 50, roaster 200; payables 40, loan 200; equity 150 (owners' 90 + retained 60).",
        p: [{ q: "Total assets?", a: ["390", "140 + 50 + 200."], d: [["340", "Include the roaster at 200."], ["150", "That's equity."]] },
            { q: "Do the books balance?", a: ["Yes: 390 = 240 + 150", "Liabilities 40 + 200; equity 150."], d: [["No: assets are 50 too high", "Recheck the liabilities: 40 + 200 = 240."], ["No: equity should be 60", "Equity includes the owners' 90."]] },
            { q: "Where did the 60 of retained earnings come from?", a: ["Year one's net income, with no dividends paid", "Net income kept adds to equity."], d: [["The loan", "The loan is a liability."], ["Depreciation", "Depreciation lowers profit; it doesn't create equity."]] }] }]),
    tf("2.8-45", 3, [
      ["Interest paid on debt affects all three statements: expense in profit, operating cash out (U.S. GAAP) and less cash on the balance sheet.", true, "Debt's cost shows up everywhere."],
      ["Interest on debt only affects the balance sheet.", false, "It's an expense and a cash outflow too."]]),
    mc("2.8-46", 3, [
      { q: "A company's operating cash flow jumps because it stopped paying suppliers on time. Which statement shows the cause?", a: ["The balance sheet: payables rose", "Working capital links the balance sheet to cash flow."],
        d: [["The income statement: revenue rose", "Revenue didn't change."], ["None: it can't be traced", "It shows up as higher payables."]] }]),
    gen("2.8-47", 3, function (R) {
      var x = R.pick([50, 100, 200]), cogs = x * R.pick([0.5, 0.6, 0.7]), t = 25, gp = x - cogs, ni = gp * (1 - t / 100), right = "Net income +" + R.money(ni, ni % 1 ? 2 : 0) + "; receivables +" + m(R, x) + "; inventory −" + m(R, cogs) + "; cash unchanged until paid";
      return { q: "A company sells " + m(R, x) + " of goods on credit that cost it " + m(R, cogs) + " (ignore tax payment timing; tax rate " + t + "%). What's the immediate effect?",
        a: [right, "Profit is earned now; the cash comes later."],
        d: [["Cash +" + m(R, x) + "; net income +" + m(R, x), "It's on credit, and the goods cost something."], ["Net income +" + m(R, gp) + "; cash +" + m(R, gp), "Tax comes off profit, and no cash has come in yet."], ["No effect until the customer pays", "Revenue is earned at the sale."]] };
    }),
    tf("2.8-48", 3, [
      ["Free cash flow can be negative even when net income is positive, if capex is large.", true, "Sunny Cup's year one: net income 60, free cash flow −150."],
      ["If net income is positive, free cash flow must be positive too.", false, "Heavy capex can make it negative."]]),
    mc("2.8-49", 3, [
      { q: "An analyst's model shows assets 10 higher than liabilities plus equity after a change. What's the likeliest bug?", a: ["One side of a transaction wasn't recorded, such as cash without its matching liability or equity", "Every entry needs both sides."],
        d: [["The tax rate is too low", "Tax affects both sides consistently if linked."], ["Nothing: models never balance", "They must balance."]] }]),
    tf("2.8-50", 3, [
      ["Stock-based pay lowers net income, is added back in operating cash flow and adds to equity.", true, "Non-cash cost paid in shares."],
      ["Stock-based pay lowers cash by its full amount.", false, "It's paid in shares, not cash."]]),
    mc("2.8-51", 3, [
      { q: "Which single number appears on all three statements, directly or as a change?", a: ["Net income", "Bottom of the income statement, top of cash flow, into retained earnings."],
        d: [["Revenue", "Revenue is only on the income statement."], ["Capex", "Capex isn't on the income statement."]] }])
  ]);
})(window.P0Bank);
