/* Question bank, skill 2.2: Assets, liabilities and equity (D44, D51). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: SEC, Beginners' Guide to Financial Statements; U.S. GAAP practice (current = within one year
   or the operating cycle if longer; internally built brands and goodwill aren't recorded; goodwill arises in acquisitions;
   most long-term assets are carried at cost less depreciation). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  // [item, broad class, detailed class]
  var ITEMS = [
    ["Cash in the bank", "An asset", "A current asset"], ["Goods in the warehouse waiting to be sold (inventory)", "An asset", "A current asset"],
    ["Money customers owe for goods already delivered (accounts receivable)", "An asset", "A current asset"],
    ["Next month's rent, paid in advance", "An asset", "A current asset"],
    ["A delivery van it expects to use for eight years", "An asset", "A long-term asset"], ["The factory building it owns", "An asset", "A long-term asset"],
    ["A patent it bought from an inventor", "An asset", "A long-term asset"],
    ["Bills owed to suppliers, due next month (accounts payable)", "A liability", "A current liability"],
    ["Wages owed to staff for last week", "A liability", "A current liability"], ["Taxes due next quarter", "A liability", "A current liability"],
    ["Cash customers paid in advance for goods not yet delivered", "A liability", "A current liability"],
    ["A bank loan due in ten years", "A liability", "A long-term liability"], ["Bonds the company issued, repayable in 2035", "A liability", "A long-term liability"],
    ["Money the owners put in", "Equity", "Equity"], ["Profits kept in the business over the years (retained earnings)", "Equity", "Equity"],
    ["A great reputation it built up itself over the years", "Not recorded on the balance sheet", "Not recorded on the balance sheet"],
    ["Its talented, loyal staff", "Not recorded on the balance sheet", "Not recorded on the balance sheet"]
  ];
  var WHY = {
    "An asset": "Assets are what the business owns or controls.", "A liability": "Liabilities are what the business owes.", "Equity": "Equity is the owners' share.",
    "Not recorded on the balance sheet": "Valuable things a business built itself, and its people, aren't recorded.",
    "A current asset": "Current assets become cash or get used up within a year.", "A long-term asset": "Long-term assets last more than a year.",
    "A current liability": "Current liabilities are due within a year.", "A long-term liability": "Long-term liabilities are due after more than a year."
  };
  B.add("2.2", [
    // ---------- Level 1: Foundation ----------
    gen("2.2-01", 1, function (R) {
      // Pick the class first so each answer comes up about equally often
      var cls = R.pick(["An asset", "A liability", "Equity", "Not recorded on the balance sheet"]);
      var it = R.pick(ITEMS.filter(function (x) { return x[1] === cls; })), right = it[1];
      var others = ["An asset", "A liability", "Equity", "Not recorded on the balance sheet"].filter(function (x) { return x !== right; });
      return { q: "On a company's balance sheet, what is this? \"" + it[0] + "\"", a: [right, WHY[right]], d: others.map(function (o) { return [o, WHY[o]]; }) };
    }),
    tf("2.2-02", 1, [
      ["Inventory, goods a business holds to sell, is an asset.", true, "It's owned and will bring in cash when sold."],
      ["Inventory is a liability because the business had to pay for it.", false, "It's owned, so it's an asset."]]),
    tf("2.2-03", 1, [
      ["Money customers owe a business is an asset called accounts receivable.", true, "The business expects to collect it."],
      ["Money customers owe a business is a liability.", false, "It's owed to the business: an asset."]]),
    tf("2.2-04", 1, [
      ["Unpaid bills to suppliers are a liability called accounts payable.", true, "The business owes them."],
      ["Unpaid bills to suppliers are an asset.", false, "Money owed by the business is a liability."]]),
    tf("2.2-05", 1, [
      ["Current assets are expected to become cash or be used up within a year.", true, "Cash, receivables, inventory."],
      ["Current assets are ones bought this month.", false, "\"Current\" is about the next year, not when they were bought."]]),
    tf("2.2-06", 1, [
      ["A loan due in ten years is a long-term liability.", true, "Due after more than a year."],
      ["A loan due in ten years is a current liability.", false, "Current liabilities are due within a year."]]),
    mc("2.2-07", 1, [
      { q: "Which is a long-term asset?", a: ["A machine expected to last ten years", "Used for more than a year."],
        d: [["Cash in the till", "Cash is a current asset."], ["Lemons to be used this week", "Those are current: used up soon."]] },
      { q: "Which is a current asset?", a: ["Money customers will pay next month", "Turns into cash within a year."],
        d: [["A building", "A building is long-term."], ["A loan from a bank", "A loan is a liability."]] }]),
    mc("2.2-08", 1, [
      { q: "What is retained earnings?", a: ["Profits kept in the business instead of paid out to owners", "It's part of equity."],
        d: [["Money owed to suppliers", "That's accounts payable, a liability."], ["Cash in the bank", "Cash is an asset."]] }]),
    tf("2.2-09", 1, [
      ["A brand's value that a company built up itself isn't recorded as an asset.", true, "Only things bought or controlled with a measurable cost are recorded."],
      ["Anything valuable a company has is listed as an asset on its balance sheet.", false, "Self-built reputation and staff aren't recorded."]]),
    mc("2.2-10", 1, [
      { q: "Which is equity?", a: ["Money the owners put into the business", "The owners' share."],
        d: [["A loan from the owner's uncle", "A loan is a liability, even from family."], ["The business's cash", "Cash is an asset."]] }]),
    tf("2.2-11", 1, [
      ["Wages a business owes its staff are a current liability.", true, "Owed, and due soon."],
      ["Wages owed to staff are an asset.", false, "The business owes them: a liability."]]),
    mc("2.2-12", 1, [
      { q: "Lily's stand owes the grocer $300, due next week. That's…", a: ["A current liability", "Owed, and due within a year."],
        d: [["A long-term liability", "It's due next week."], ["A current asset", "The stand owes it; it isn't owed to the stand."]] }]),
    gen("2.2-13", 1, function (R) {
      var c = R.int(2, 20) * 100, r = R.int(1, 10) * 100, inv = R.int(1, 10) * 100, van = R.int(10, 40) * 100, right = m(R, c + r + inv);
      return { q: "A shop has cash of " + m(R, c) + ", receivables of " + m(R, r) + ", inventory of " + m(R, inv) + " and a van worth " + m(R, van) + ". What are its current assets?",
        a: [right, "Cash + receivables + inventory; the van is long-term."],
        d: R.uniq(right, [[m(R, c + r + inv + van), "The van lasts years: it's long-term."], [m(R, c), "Receivables and inventory are current too."], [m(R, c + inv), "Receivables are current too."]]) };
    }),
    mc("2.2-14", 1, [
      { q: "Why are assets and liabilities split into current and long-term?", a: ["To show what's coming in and due within the next year", "It helps judge whether bills can be paid."],
        d: [["To show which ones are newest", "It's about the next year, not age."], ["Because rules forbid adding them up", "Totals are shown too."]] }]),
    tf("2.2-15", 1, [
      ["Money customers paid in advance, for goods not yet delivered, is a liability.", true, "The business owes them the goods (or a refund)."],
      ["Customer prepayments are revenue as soon as the cash arrives.", false, "Until the goods are delivered, it's a liability."]]),
    mc("2.2-16", 1, [
      { q: "Which is the misconception?", a: ["\"Anything valuable is an asset on the books.\"", "A self-built reputation or great staff aren't recorded."],
        d: [["\"Cash is an asset.\"", "That's true."], ["\"Supplier bills are liabilities.\"", "That's true."]] }]),

    // ---------- Level 2: Applied ----------
    gen("2.2-20", 2, function (R) {
      var it = R.pick(ITEMS.filter(function (x) { return x[1] !== "Not recorded on the balance sheet"; })), right = it[2];
      var others = ["A current asset", "A long-term asset", "A current liability", "A long-term liability", "Equity"].filter(function (x) { return x !== right; });
      return { q: "Classify it: \"" + it[0] + "\"", a: [right, WHY[right]], d: R.shuffle(others).slice(0, 3).map(function (o) { return [o, WHY[o]]; }) };
    }),
    gen("2.2-21", 2, function (R) {
      var cl = R.int(2, 20) * 1000, ratio = R.pick([0.5, 0.8, 1.2, 1.5, 2, 2.5, 3]), ca = Math.round(cl * ratio), right = String(ratio);
      return { q: "A company has current assets of " + m(R, ca) + " and current liabilities of " + m(R, cl) + ". What's its current ratio (current assets ÷ current liabilities)?",
        a: [right, m(R, ca) + " ÷ " + m(R, cl) + " = " + ratio + (ratio < 1 ? ": less than 1, so bills due within a year exceed what's coming in." : ": it has more coming in within a year than it owes.")],
        d: R.uniq(right, [[String(Math.round(cl / ca * 100) / 100), "That's upside down: current liabilities ÷ current assets."], [m(R, ca - cl), "That's working capital, in dollars, not the ratio."], [String(Math.round(ratio * 10 * 10) / 10), "Check the division."]]) };
    }),
    gen("2.2-22", 2, function (R) {
      var ca = R.int(5, 40) * 1000, cl = R.int(5, 40) * 1000; if (cl === ca) cl += 1000; var wc = ca - cl, right = (wc < 0 ? "−" : "") + m(R, Math.abs(wc));
      return { q: "Current assets are " + m(R, ca) + " and current liabilities are " + m(R, cl) + ". What's the working capital (current assets − current liabilities)?",
        a: [right, wc >= 0 ? "Positive: more coming in within a year than due." : "Negative: more due within a year than coming in."],
        d: R.uniq(right, [[(wc < 0 ? "" : "−") + m(R, Math.abs(wc)), "Check the sign: current assets minus current liabilities."], [m(R, ca + cl), "Subtract, don't add."], [String(Math.round(ca / cl * 100) / 100), "That's the current ratio, not working capital."]]) };
    }),
    tf("2.2-23", 2, [
      ["Rent paid in advance for next month is a current asset.", true, "It's a benefit the business will use up soon (a prepaid expense)."],
      ["Rent paid in advance is an expense the moment it's paid.", false, "Until the month is used, it's a prepaid asset."]]),
    mc("2.2-24", 2, [
      { q: "A company bought a patent from an inventor for $2 million. On its balance sheet, the patent is…", a: ["A long-term (intangible) asset", "It was bought, so it's recorded, and it lasts years."],
        d: [["Not recorded, because you can't touch it", "Bought intangible assets are recorded."], ["A current asset", "It lasts more than a year."]] }]),
    tf("2.2-25", 2, [
      ["Most long-term assets, such as machines, are recorded at what they cost, minus wear over time.", true, "Not at today's market price."],
      ["A company's buildings are recorded at whatever they'd sell for today.", false, "Most long-term assets are recorded at cost, less depreciation."]]),
    sc("2.2-26", 2, [
      { s: "Lily's stand at the end of June: cash $900, $100 the PTA owes her, $50 of lemons, a $400 cart. She owes the grocer $150 (due next week) and her uncle $200 (due in two years).",
        p: [{ q: "What are the stand's current assets?", a: ["$1,050", "$900 + $100 + $50; the cart is long-term."], d: [["$1,450", "The cart lasts years: it's long-term."], ["$900", "The PTA's $100 and the lemons are current too."]] },
            { q: "What are its current liabilities?", a: ["$150", "Only the grocer is due within a year."], d: [["$350", "The uncle's loan is due in two years."], ["$200", "That's the long-term loan."]] },
            { q: "What's Lily's equity?", a: ["$1,100", "Assets $1,450 − liabilities $350."], d: [["$1,450", "That's total assets."], ["$900", "Equity is assets minus liabilities, not cash."]] }] }]),
    mc("2.2-27", 2, [
      { q: "A company's current ratio is 0.6. What might that warn of?", a: ["Bills due within a year are bigger than what's coming in", "It may need to borrow or raise cash."],
        d: [["It has too much cash", "A low ratio means the opposite."], ["It has no long-term debt", "The ratio says nothing about long-term debt."]] }]),
    tf("2.2-28", 2, [
      ["Retained earnings grow when a company keeps its profits instead of paying them out.", true, "Profit kept adds to equity."],
      ["Retained earnings is a pile of cash kept in a separate bank account.", false, "It's part of equity, a running total of kept profits, not a cash account."]]),
    mc("2.2-29", 2, [
      { q: "Which pair is both current?", a: ["Inventory and accounts payable", "Inventory is a current asset; payables are a current liability."],
        d: [["A building and a ten-year loan", "Both are long-term."], ["Cash and a 20-year mortgage", "The mortgage is long-term."]] }]),
    tf("2.2-30", 2, [
      ["A company's balance sheet usually lists assets starting with the ones closest to cash.", true, "Cash first, then receivables, inventory and long-term assets."],
      ["Balance sheets list assets in alphabetical order.", false, "They're usually listed from most to least liquid."]]),
    gen("2.2-31", 2, function (R) {
      var start = R.int(10, 60) * 1000, ni = R.int(2, 20) * 1000, div = R.int(1, 6) * 1000, end = start + ni - div, right = m(R, end);
      return { q: "Retained earnings were " + m(R, start) + ". This year the company earned " + m(R, ni) + " of net income and paid " + m(R, div) + " of dividends to its owners. What are retained earnings now?",
        a: [right, m(R, start) + " + " + m(R, ni) + " − " + m(R, div) + " = " + right + "."],
        d: R.uniq(right, [[m(R, start + ni), "Dividends paid out reduce retained earnings."], [m(R, start + ni + div), "Dividends are subtracted, not added."], [m(R, ni - div), "Start from last year's retained earnings."]]) };
    }),
    mc("2.2-32", 2, [
      { q: "A customer pays $500 for a sofa that will be delivered next month. Today, the store records…", a: ["Cash of $500 and a liability of $500 until delivery", "It owes the sofa."],
        d: [["Revenue of $500", "The sale isn't earned until delivery."], ["Nothing until delivery", "The cash has arrived and must be recorded."]] }]),
    tf("2.2-33", 2, [
      ["Equity includes the money owners put in and the profits kept in the business.", true, "Paid-in capital plus retained earnings."],
      ["Equity includes the company's bank loans.", false, "Loans are liabilities."]]),
    mc("2.2-34", 2, [
      { q: "Two shops each have $10,000 of current assets. Shop A owes $4,000 within a year; Shop B owes $12,000. Which is in the tighter spot?", a: ["Shop B: it owes more within a year than it has coming in", "Its current ratio is below 1."],
        d: [["Shop A", "Shop A has a cushion: $10,000 vs $4,000."], ["Neither: their assets are the same", "What they owe differs."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("2.2-40", 3, function (R) {
      var total = R.pick([5, 6, 8, 10]) * 10000, yrs = R.pick([5, 10]), pay = total / yrs, right = m(R, pay);
      return { q: "A company owes a " + m(R, total) + " loan that it repays " + m(R, pay) + " a year for " + yrs + " years. How much of it is a current liability today?",
        a: [right, "The part due within the next year is current (\"current portion of long-term debt\"); the rest is long-term."],
        d: R.uniq(right, [[m(R, total), "Only the next year's repayment is due within a year."], ["$0, because it's a long-term loan", "The next year's repayment is current."], [m(R, total - pay), "That's the long-term part."]]) };
    }),
    mc("2.2-41", 3, [
      { q: "When does goodwill appear on a balance sheet?", a: ["When a company buys another for more than the fair value of its net assets", "Self-built goodwill isn't recorded; bought goodwill is."],
        d: [["Whenever customers like the company", "Self-built goodwill isn't recorded."], ["When the company makes a profit", "Profit adds to retained earnings, not goodwill."]] }]),
    tf("2.2-42", 3, [
      ["\"Current\" means within one year, or within the business's normal operating cycle if that's longer.", true, "For example, a whisky distiller ageing stock for years."],
      ["\"Current\" always means within exactly 30 days.", false, "It's a year, or the operating cycle if longer."]]),
    mc("2.2-43", 3, [
      { q: "A company has $5 million in cash but $8 million of bills due within three months and little else coming in. What's the risk?", a: ["It could run short of cash to pay bills, even if it's profitable", "That's liquidity risk."],
        d: [["None: $5 million is a lot of cash", "It's less than what's due soon."], ["Its equity must be negative", "This says nothing directly about equity."]] }]),
    tf("2.2-44", 3, [
      ["A stock's book value per share comes from balance-sheet equity divided by the number of shares.", true, "It's an accounting figure, often far from the share price."],
      ["Book value per share is always equal to the share price.", false, "The market price usually differs from book value."]]),
    mc("2.2-45", 3, [
      { q: "Why might a software company have equity much smaller than its stock market value?", a: ["Its biggest strengths, like self-built software and talent, aren't recorded as assets", "Book value misses many intangible strengths."],
        d: [["Because software companies can't own assets", "They own assets; many intangibles just aren't recorded."], ["Because its auditors made a mistake", "It's how the rules work, not a mistake."]] }]),
    sc("2.2-46", 3, [
      { s: "A retailer's balance sheet: cash $2m, receivables $1m, inventory $5m, stores and fittings $12m. It owes suppliers $4m (due within 60 days), staff $1m, and a bank $9m (due in 2032).",
        p: [{ q: "What are current assets?", a: ["$8m", "$2m + $1m + $5m."], d: [["$20m", "Stores and fittings are long-term."], ["$3m", "Inventory is current too."]] },
            { q: "What's the current ratio?", a: ["1.6", "$8m ÷ $5m of current liabilities."], d: [["0.6", "The bank loan isn't current."], ["4", "Divide current assets by current liabilities."]] },
            { q: "What's the equity?", a: ["$6m", "$20m of assets − $14m of liabilities."], d: [["$20m", "That's total assets."], ["$15m", "Include the bank loan in liabilities."]] }] }]),
    tf("2.2-47", 3, [
      ["A company can have positive equity and still run out of cash.", true, "If its assets are tied up in long-term things and bills come due."],
      ["A company with positive equity can never run short of cash.", false, "Equity isn't cash; timing matters."]]),
    mc("2.2-48", 3, [
      { q: "A bank holds a 30-year mortgage it lent to a homeowner. For the bank, the mortgage is…", a: ["A long-term asset: the homeowner owes the bank", "One side's debt is the other side's asset."],
        d: [["A liability", "For the borrower it's a liability; for the lender it's an asset."], ["Equity", "It's money owed to the bank."]] }]),
    gen("2.2-49", 3, function (R) {
      var cash = R.int(1, 8) * 1000, rec = R.int(1, 8) * 1000, inv = R.int(2, 12) * 1000, cl = R.int(4, 15) * 1000, q = Math.round((cash + rec) / cl * 100) / 100, right = String(q);
      return { q: "Cash " + m(R, cash) + ", receivables " + m(R, rec) + ", inventory " + m(R, inv) + ", current liabilities " + m(R, cl) + ". What's the quick ratio ((cash + receivables) ÷ current liabilities), which leaves out inventory?",
        a: [right, "(" + m(R, cash) + " + " + m(R, rec) + ") ÷ " + m(R, cl) + " ≈ " + q + ". Inventory is left out because it may be slow to turn into cash."],
        d: R.uniq(right, [[String(Math.round((cash + rec + inv) / cl * 100) / 100), "That includes inventory: it's the current ratio."], [String(Math.round(cash / cl * 100) / 100), "Receivables count too."], [String(Math.round(cl / (cash + rec) * 100) / 100), "That's upside down."]]) };
    }),
    tf("2.2-50", 3, [
      ["Under U.S. accounting rules, a company's own brand built through advertising isn't recorded as an asset.", true, "Advertising is an expense; the brand built from it isn't capitalized."],
      ["A company records its own brand as an asset at the value its marketing team estimates.", false, "Self-built brands aren't recorded."]]),
    mc("2.2-51", 3, [
      { q: "An analyst compares two shops with the same profit. Shop A has $1m of inventory; Shop B has $4m. What's one question to ask?", a: ["Why does B need so much inventory: is it selling slowly?", "Cash tied up in stock is cash not available."],
        d: [["Nothing: inventory doesn't matter if profit is the same", "Inventory ties up cash and can lose value."], ["Whether B's inventory counts as a liability", "Inventory is an asset."]] }])
  ]);
})(window.P0Bank);
