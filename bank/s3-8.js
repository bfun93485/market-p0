/* Question bank, skill 3.8: Buybacks, stock pay and dilution (D44, D57). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Your slice = your shares ÷ all shares. Stock-based compensation (SBC) is expensed but added back in operating cash flow
   as non-cash; Damodaran argues it should be treated as a real expense. Net buyback yield = (repurchases − issuance) ÷
   market cap. Treasury stock method: extra shares from in-the-money options = options − (options × strike ÷ price).
   A buyback announcement (authorization) doesn't oblige a company to buy. Sunny Cup: 60,000 shares + 3,000 to staff →
   EPS $60,000 ÷ 63,000 ≈ $0.95. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(x, 2); }
  function m(R, x) { return R.money(x, 0); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("3.8", [
    // ---------- Level 1: Foundation ----------
    gen("3.8-01", 1, function (R) {
      var p = R.pick([5, 10, 20, 25, 50]), n = R.pick([10, 20, 50, 100]), fall = Math.round((1 - 1 / (1 + p / 100)) * 1000) / 10, right = "It falls about " + fall + "%";
      return { q: "The share count rises from " + n + " million to " + Math.round(n * (1 + p / 100) * 10) / 10 + " million while net income stays the same. What happens to EPS?",
        a: [right, "The same profit over " + (1 + p / 100) + " times the shares: EPS × 1/" + (1 + p / 100) + "."],
        d: R.uniq(right, [["It rises " + p + "%", "More shares means less profit per share."], ["Nothing", "The same profit is split over more shares."], ["It falls exactly " + (p * 2) + "%", "Recompute: 1 − 1 ÷ " + (1 + p / 100) + "."]]).slice(0, 3) };
    }),
    tf("3.8-02", 1, [
      ["New shares dilute existing owners.", true, "The same company is split into more slices."],
      ["Issuing new shares makes each existing share own more of the company.", false, "Each owns less."]]),
    mc("3.8-03", 1, [
      { q: "What does a buyback do?", a: ["Uses the company's cash to buy and cancel its own shares, so each remaining share owns more", "Fewer slices of the same company."],
        d: [["Creates new shares", "That's issuance."], ["Pays staff in stock", "That's stock-based pay."]] }]),
    tf("3.8-04", 1, [
      ["Stock-based pay is recorded as an expense even though no cash leaves.", true, "It's a real cost to owners."],
      ["Stock-based pay never appears as an expense.", false, "It's expensed on the income statement."]]),
    gen("3.8-05", 1, function (R) {
      var n = R.pick([100, 200, 400, 500, 1000]), own = R.pick([5, 10, 20, 25]), add = R.pick([25, 50, 100, 150, 200]), mine = n * own / 100, right = k(mine / (n + add) * 100) + "%";
      return { q: "A company has " + n + " shares and you own " + mine + " (" + own + "%). It issues " + add + " new shares to its staff. What's your stake now?",
        a: [right, mine + " ÷ " + (n + add) + " = " + right + "."],
        d: R.uniq(right, [[own + "%", "The new shares shrink your slice."], [k(mine / (n - add > 0 ? n - add : n / 2) * 100) + "%", "New shares are added, not taken away."], [k((mine + add) / (n + add) * 100) + "%", "The new shares went to staff, not you."]]).slice(0, 3) };
    }),
    tf("3.8-06", 1, [
      ["Stock-based pay is added back in the cash flow statement because no cash leaves.", true, "It's non-cash, but owners still pay through dilution."],
      ["Stock-based pay is subtracted a second time in the cash flow statement.", false, "It's added back as a non-cash expense."]]),
    mc("3.8-07", 1, [
      { q: "A company has 100 million shares and you own 1 million. It issues 25 million new shares to pay its staff. What's your stake now?", a: ["0.8%, down from 1%", "1 million of 125 million."],
        d: [["1%, unchanged", "There are now 125 million shares."], ["1.25%", "New shares shrink your stake; they don't grow it."]] }]),
    tf("3.8-08", 1, [
      ["A buyback that only cancels out shares given to staff doesn't grow your slice.", true, "The share count stays flat."],
      ["Any buyback always grows your slice, however many new shares are issued.", false, "New shares can cancel it out."]]),
    mc("3.8-09", 1, [
      { q: "Which number best shows whether owners are being diluted over time?", a: ["The diluted share count, over several years", "Rising, flat or falling?"],
        d: [["The dividend yield", "That's about payouts."], ["The P/E", "That's about price."]] }]),
    tf("3.8-10", 1, [
      ["Many adjusted (non-GAAP) earnings figures leave out stock-based pay.", true, "One reason adjusted profit looks higher."],
      ["Adjusted earnings always include stock-based pay.", false, "It's often excluded."]]),
    mc("3.8-11", 1, [
      { q: "A company pays its engineers mostly in new shares. A friend says that's free for owners because no cash goes out. Who actually pays?", a: ["Existing owners, whose slice shrinks as new shares are issued", "Dilution is the cost, even without cash leaving."],
        d: [["Nobody: stock pay is free", "New shares dilute existing owners."], ["The company's customers", "The cost falls on shareholders through dilution."]] }]),
    tf("3.8-12", 1, [
      ["Options and restricted shares already granted can add to the share count later.", true, "They turn into shares when they vest or are exercised."],
      ["Options already granted can never add shares.", false, "They can, when exercised."]]),
    mc("3.8-13", 1, [
      { q: "Diluted EPS differs from basic EPS because it…", a: ["Counts the extra shares that options and convertibles could create", "A more cautious share count."],
        d: [["Leaves out preferred dividends", "Both take them off."], ["Uses next year's profit", "Both use this period's profit."]] }]),
    gen("3.8-14", 1, function (R) {
      var sh = R.pick([50000, 60000, 80000, 100000]), ni = sh * R.pick([1, 1.5, 2]), add = sh * R.pick([5, 10, 20]) / 100, eps = Math.round(ni / (sh + add) * 100) / 100, right = c2(R, eps);
      return { q: "A company has " + R.count(sh) + " shares and net income of " + m(R, ni) + ". It gives " + R.count(add) + " new shares to staff. With the same profit, what's EPS now?",
        a: [right, m(R, ni) + " ÷ " + R.count(sh + add) + " ≈ " + right + "."],
        d: R.uniq(right, [[c2(R, ni / sh), "That's before the new shares."], [c2(R, Math.round(ni / (sh - add) * 100) / 100), "New shares are added to the count."], [c2(R, Math.round(ni / sh * (1 - 2 * add / sh) * 100) / 100), "Recompute: profit ÷ new share count."]]).slice(0, 3) };
    }),
    tf("3.8-15", 1, [
      ["A buyback helps the owners who don't sell most when the shares are bought for less than they're worth.", true, "Value moves to the remaining owners."],
      ["A buyback helps remaining owners equally at any price.", false, "Overpaying moves value to the sellers."]]),
    mc("3.8-16", 1, [
      { q: "Where does the money for buybacks come from?", a: ["Cash from the business, or borrowing", "It leaves the company."],
        d: [["From the new shares it issues", "Issuing shares is the opposite of a buyback."], ["From the stock exchange", "Exchanges don't fund buybacks."]] }]),

    // ---------- Level 2: Applied ----------
    sc("3.8-20", 2, [
      { s: "A company has 100 million shares. This year it gives staff 3 million new shares and spends $300 million buying back 3 million shares.",
        p: [{ q: "How many shares are there at the end of the year?", a: ["100 million", "+3 million − 3 million."], d: [["97 million", "Add the staff shares too."], ["103 million", "Take off the buyback."]] },
            { q: "What did the $300 million really pay for?", a: ["Cancelling the staff shares: in effect, staff pay", "It kept the count flat."], d: [["A bigger slice for owners", "Owners' slices didn't grow."], ["New equipment", "It bought shares."]] },
            { q: "Did owners get cash back, on net?", a: ["No: their slice is the same as before", "The buyback only offset dilution."], d: [["Yes: $300 million", "It went to cancel staff shares."], ["Yes: 3% more ownership each", "The count didn't fall."]] }] }]),
    gen("3.8-21", 2, function (R) {
      var n = R.pick([100, 200, 500]), iss = R.pick([1, 2, 3, 4]), bb = R.pick([1, 2, 3, 4, 5]), w = 0;
      while (bb === iss && w++ < 10) bb = R.pick([1, 2, 3, 4, 5]);
      var net = (iss - bb) * n / 100, right = net > 0 ? "Up " + net + " million: owners are diluted" : "Down " + (-net) + " million: owners' slices grow";
      return { q: "A company with " + n + " million shares issues " + (iss * n / 100) + " million to staff and buys back " + (bb * n / 100) + " million. What happens to the share count?",
        a: [right, (iss * n / 100) + " issued − " + (bb * n / 100) + " bought back = " + (net > 0 ? "+" : "−") + Math.abs(net) + " million."],
        d: R.uniq(right, [[net > 0 ? "Down " + net + " million: owners' slices grow" : "Up " + (-net) + " million: owners are diluted", "Check the direction: issued minus bought back."], ["Unchanged", "Issuance and buybacks don't match."], ["Down " + (bb * n / 100) + " million", "Count the new staff shares too."]]).slice(0, 3) };
    }),
    tf("3.8-22", 2, [
      ["If the share count grows 3% a year, net income must grow about 3% just to keep EPS flat.", true, "Dilution eats the growth."],
      ["If net income is flat, EPS stays flat however much the share count grows.", false, "More shares lower EPS."]]),
    gen("3.8-23", 2, function (R) {
      var f = R.int(20, 90) * 1e7, s = R.int(2, 15) * 1e7, right = R.big(f - s);
      return { q: "A company reports free cash flow of " + R.big(f) + ", which includes " + R.big(s) + " of stock-based pay added back as non-cash. If you treat the stock pay as a real cost, what's free cash flow?",
        a: [right, R.big(f) + " − " + R.big(s) + " = " + right + "."],
        d: R.uniq(right, [[R.big(f), "That treats stock pay as free."], [R.big(f + s), "Subtract it, don't add it again."], [R.big(s), "That's the stock pay alone."]]).slice(0, 3) };
    }),
    mc("3.8-24", 2, [
      { q: "A company says it \"returned $5 billion to shareholders through buybacks\", but its share count rose over the year. What's going on?", a: ["It issued more new shares, mostly to staff, than it bought back", "The buybacks didn't even offset the dilution."],
        d: [["Buybacks always shrink the count, so it's an error", "New shares can outweigh them."], ["Its profits rose", "That doesn't change the share count."]] }]),
    tf("3.8-25", 2, [
      ["Buying back shares at prices above what they're worth moves value from the remaining owners to the sellers.", true, "Overpaying hurts those who stay."],
      ["Buybacks create value at any price.", false, "Price matters."]]),
    gen("3.8-26", 2, function (R) {
      var px = R.pick([20, 25, 40, 50, 80, 100]), cash = R.pick([1, 2, 4, 5]) * px * 1e6, ret = cash / px, n = R.pick([50, 100, 200]) * 1e6, ni = n * R.pick([1, 2, 3]), eps0 = ni / n, eps1 = Math.round(ni / (n - ret) * 100) / 100, right = c2(R, eps1);
      return { q: "A company with " + R.count(n) + " shares and net income of " + R.big(ni) + " spends " + R.big(cash) + " buying back shares at $" + px + ". With the same profit, what's EPS afterwards?",
        a: [right, R.count(ret) + " shares retired; " + R.big(ni) + " ÷ " + R.count(n - ret) + " ≈ " + right + "."],
        d: R.uniq(right, [[c2(R, eps0), "That's before the buyback."], [c2(R, Math.round(ni / (n + ret) * 100) / 100), "A buyback reduces the share count."], [c2(R, Math.round((ni - cash) / n * 100) / 100), "The cash spent isn't taken off profit."]]).slice(0, 3) };
    }),
    mc("3.8-27", 2, [
      { q: "Why do some investors subtract stock-based pay when judging free cash flow?", a: ["It's a real cost paid through dilution, so leaving it out overstates the owners' cash", "Treat it like cash pay."],
        d: [["Because it's paid in cash", "It isn't; that's why it's added back."], ["Because regulators require it", "It's an analyst's choice."]] }]),
    tf("3.8-28", 2, [
      ["Buybacks reduce a company's cash or add to its debt.", true, "The money has to come from somewhere."],
      ["Buybacks have no effect on a company's cash.", false, "They use cash."]]),
    mc("3.8-29", 2, [
      { q: "What is net buyback yield?", a: ["Buybacks minus new shares issued, in dollars, divided by market cap", "The net cash returned through the share count."],
        d: [["Dividends ÷ price", "That's dividend yield."], ["Shares bought ÷ shares issued", "It's measured in dollars against market cap."]] }]),
    gen("3.8-30", 2, function (R) {
      var d = R.pick([2, 3, 4, 5]), n = R.pick([5, 10]), tot = Math.round((Math.pow(1 + d / 100, n) - 1) * 1000) / 10, right = tot + "%";
      return { q: "A company's share count grows " + d + "% a year from stock pay. About how much bigger is the count after " + n + " years?",
        a: [right, "(1 + " + d + "%)^" + n + " − 1 ≈ " + right + ". Small yearly dilution adds up."],
        d: R.uniq(right, [[(d * n) + "%", "Close, but it compounds, so it's a little more."], [d + "%", "That's one year."], [Math.round(tot * 2 * 10) / 10 + "%", "Recompute: compound the yearly growth."]]).slice(0, 3) };
    }),
    tf("3.8-31", 2, [
      ["Tech companies often pay a large part of staff pay in stock.", true, "Watch their share counts."],
      ["Stock-based pay is rare in tech.", false, "It's common there."]]),
    mc("3.8-32", 2, [
      { q: "EPS rose 8% while net income rose 2%. What's the most likely reason?", a: ["The share count fell about 6% through buybacks", "Fewer shares lifted EPS."],
        d: [["The share count rose 6%", "That would lower EPS."], ["Revenue rose 8%", "Net income only rose 2%."]] }]),
    tf("3.8-33", 2, [
      ["Issuing new shares to buy another company dilutes existing owners unless the deal adds enough profit.", true, "More slices need more pizza."],
      ["Shares issued for an acquisition never dilute anyone.", false, "They do unless the deal pays its way."]]),
    sc("3.8-34", 2, [
      { s: "Ironbark Games: net income $200 million; 100 million shares; stock-based pay of $50 million a year, added back in cash flow; reported free cash flow $260 million.",
        p: [{ q: "What's its EPS?", a: ["$2.00", "$200m ÷ 100m."], d: [["$2.60", "That's free cash flow per share."], ["$2.50", "Recompute: 200 ÷ 100."]] },
            { q: "What's free cash flow if stock pay is treated as a real cost?", a: ["$210 million", "$260m − $50m."], d: [["$260 million", "That treats stock pay as free."], ["$310 million", "Subtract, don't add."]] },
            { q: "If it issues 2 million new shares a year to staff and net income stays flat, about what's EPS next year?", a: ["$1.96", "$200m ÷ 102m."], d: [["$2.00", "The new shares lower EPS."], ["$2.04", "More shares means less per share."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.8-40", 3, function (R) {
      var sh = R.pick([1, 2, 3, 5]) * 1e6, px = R.pick([40, 50, 80, 100, 150]), right = R.big(sh * px);
      return { q: "A company grants staff " + R.count(sh) + " shares while its stock trades at $" + px + ". Roughly what does that grant cost the existing owners?",
        a: [right, R.count(sh) + " × $" + px + " = " + right + " of value handed to staff."],
        d: R.uniq(right, [["Nothing: no cash leaves", "Owners pay through dilution."], [R.big(sh * px / 10), "Check the multiplication."], [R.big(sh), "Multiply by the share price."]]).slice(0, 3) };
    }),
    mc("3.8-41", 3, [
      { q: "Some valuation experts argue stock-based pay should be treated just like cash pay. Why?", a: ["Owners bear the cost either way: in cash, or through new shares", "Paying in kind still costs the owners."],
        d: [["Because stock pay is illegal", "It's legal and common."], ["Because stock pay is tax-free", "That's not the argument."]] }]),
    tf("3.8-42", 3, [
      ["If a company paid staff in cash instead of shares, its free cash flow would fall by about that amount.", true, "Stock pay flatters free cash flow."],
      ["Paying staff in cash instead of shares would raise free cash flow.", false, "It would lower it."]]),
    gen("3.8-43", 3, function (R) {
      var opt = R.pick([1, 2, 4, 5]) * 1e6, strike = R.pick([10, 20, 25, 40]), px = strike * R.pick([2, 4, 5]), add = opt - opt * strike / px, right = R.count(add);
      return { q: "Staff hold " + R.count(opt) + " options with a strike price of $" + strike + ". The shares trade at $" + px + ". Using the treasury stock method (the company uses the strike money to buy back shares), how many extra shares does diluted EPS count?",
        a: [right, "Strike money buys back " + R.count(opt * strike / px) + " shares at $" + px + "; " + R.count(opt) + " − that = " + right + "."],
        d: R.uniq(right, [[R.count(opt), "The strike money buys some shares back."], [R.count(opt * strike / px), "That's the shares bought back, not the extra shares."], ["0", "Options in the money add shares."]]).slice(0, 3) };
    }),
    sc("3.8-44", 3, [
      { s: "A company spends $1 billion buying back its shares at $100. An analyst thinks each share is really worth $70.",
        p: [{ q: "How many shares does it retire?", a: ["10 million", "$1bn ÷ $100."], d: [["14.3 million", "That uses $70."], ["100 million", "Recompute: 1,000m ÷ 100."]] },
            { q: "If the analyst is right, did the buyback help remaining owners?", a: ["No: it paid $30 a share more than they're worth, moving value to the sellers", "Overpaying hurts those who stay."], d: [["Yes: any buyback helps", "Price matters."], ["It made no difference", "It moved value."]] },
            { q: "What if it had bought at $50 instead?", a: ["It would retire 20 million shares and move value to the remaining owners", "Buying below value helps those who stay."], d: [["It would retire 5 million shares", "Lower price, more shares."], ["Nothing changes", "Price changes everything here."]] }] }]),
    tf("3.8-45", 3, [
      ["Borrowing to buy back shares can raise EPS while also raising risk.", true, "Fewer shares, but more debt and interest."],
      ["Debt-funded buybacks can't change EPS.", false, "They usually change it."]]),
    mc("3.8-46", 3, [
      { q: "Which measure best shows how much staff pay dilutes owners each year?", a: ["Shares issued to staff each year, as a % of shares outstanding", "The yearly dilution rate."],
        d: [["The dividend yield", "That's a payout."], ["The gross margin", "That's profitability."]] }]),
    gen("3.8-47", 3, function (R) {
      var n = 100, ni = R.pick([200, 300, 400]), px = R.pick([40, 50, 60]), b = R.pick([500, 1000]), r = R.pick([4, 5, 6]);
      var newNi = ni - b * r / 100, newN = n - b / px, eps = Math.round(newNi / newN * 100) / 100, right = c2(R, eps), eps0 = ni / n;
      return { q: "100 million shares; net income $" + ni + " million; price $" + px + ". The company borrows $" + b + " million at " + r + "% after tax to buy back shares. About what's the new EPS?",
        a: [right, "Profit $" + ni + "m − interest $" + (b * r / 100) + "m = $" + newNi + "m; shares 100m − " + k(b / px) + "m = " + k(newN) + "m; EPS ≈ " + right + "."],
        d: R.uniq(right, [[c2(R, eps0), "That's before the buyback."], [c2(R, Math.round(ni / newN * 100) / 100), "Take off the new interest."], [c2(R, Math.round(newNi / n * 100) / 100), "The share count fell too."]]).slice(0, 3) };
    }),
    tf("3.8-48", 3, [
      ["Announcing a buyback doesn't oblige a company to complete it.", true, "It's an authorization, not a promise."],
      ["A buyback announcement legally requires every share to be bought.", false, "Companies can buy less, or none."]]),
    mc("3.8-49", 3, [
      { q: "Two companies grew EPS 10%. A's net income grew 10%; B's was flat, and buybacks did the rest. Which growth is higher quality?", a: ["A's: it came from the business itself", "Buybacks can't go on forever."],
        d: [["B's: buybacks are better than growth", "They're financing, not business growth."], ["They're the same: both 10%", "The source matters."]] }]),
    gen("3.8-50", 3, function (R) {
      var iss = R.pick([1, 2, 3, 4]) * 1e6, px = R.pick([30, 50, 75, 100, 120]), right = R.big(iss * px);
      return { q: "A company gives staff " + R.count(iss) + " new shares a year. To keep its share count flat at a price of $" + px + ", how much must it spend on buybacks each year?",
        a: [right, R.count(iss) + " × $" + px + " = " + right + ": cash that, in effect, pays staff."],
        d: R.uniq(right, [["Nothing: stock pay is free", "Cancelling the new shares costs cash."], [R.big(iss * px / 2), "Check the multiplication."], [R.big(iss), "Multiply by the price."]]).slice(0, 3) };
    }),
    tf("3.8-51", 3, [
      ["Stock-based pay can line up staff with owners, but it still costs owners through dilution.", true, "Both can be true."],
      ["Stock-based pay costs owners nothing.", false, "They pay through dilution."]])
  ]);
})(window.P0Bank);
