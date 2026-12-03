/* Question bank, skill 2.6: Why profit isn't cash (D44, D52). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: FASB ASC 230 (indirect method: working capital changes adjust net income to operating cash);
   standard working-capital measures (days sales outstanding = receivables ÷ revenue × 365; cash conversion cycle =
   DSO + days inventory − days payables). Lily's June and July match lessons 2.4 and 2.5. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function sm(R, x) { return (x < 0 ? "−" : "+") + m(R, Math.abs(x)); }
  B.add("2.6", [
    // ---------- Level 1: Foundation ----------
    gen("2.6-01", 1, function (R) {
      var item = R.pick(["receivables", "inventory", "payables"]), up = Math.random() < 0.5, x = R.int(1, 20) * 10;
      var higher = (item === "payables") === up, right = higher ? m(R, x) + " higher than profit" : m(R, x) + " lower than profit";
      var why = item === "payables" ? (up ? "Unpaid bills keep cash in the business for now." : "Paying down bills uses cash.") : (up ? "More " + item + " ties up cash." : "Less " + item + " frees cash.");
      return { q: "This year " + item + " " + (up ? "rose" : "fell") + " by " + m(R, x) + ". Compared with profit, operating cash flow is…", a: [right, why],
        d: [[higher ? m(R, x) + " lower than profit" : m(R, x) + " higher than profit", "Check the direction: " + why.toLowerCase()], ["The same as profit", "Working capital changes move cash away from profit."]] };
    }),
    tf("2.6-02", 1, [
      ["A profitable company can run out of cash.", true, "If cash is tied up in inventory and receivables while bills come due."],
      ["A profitable company can't run out of cash.", false, "That's the misconception this lesson fixes."]]),
    tf("2.6-03", 1, [
      ["Rising inventory ties up cash.", true, "Cash went into stock that hasn't been sold yet."],
      ["Rising inventory adds to cash.", false, "Buying stock uses cash until it's sold and paid for."]]),
    tf("2.6-04", 1, [
      ["When customers pay faster, the business has more cash, even if profit is unchanged.", true, "Lower receivables, more cash."],
      ["Customers paying faster raises profit.", false, "It changes cash timing, not profit."]]),
    mc("2.6-05", 1, [
      { q: "What is working capital?", a: ["Money tied up in day-to-day running: inventory and receivables, minus payables", "It moves cash away from profit as it grows or shrinks."],
        d: [["The cash in the bank", "Cash is separate; working capital is about what's tied up."], ["Long-term loans", "Those are long-term liabilities."]] }]),
    tf("2.6-06", 1, [
      ["Paying suppliers later keeps cash in the business for longer.", true, "Higher payables mean the supplier's money is still in your account."],
      ["Paying suppliers later lowers the business's cash.", false, "It keeps cash in the business for now."]]),
    mc("2.6-07", 1, [
      { q: "Lily's June profit was $200, but June's cash rose $400. Why?", a: ["She hadn't paid the grocer $300 yet, though the PTA still owed her $100", "$200 − $100 + $300 = $400."],
        d: [["She made extra sales she didn't record", "All sales were recorded."], ["Profit is always half of cash", "There's no such rule."]] }]),
    tf("2.6-08", 1, [
      ["Over time, profit and cash tend to catch up with each other once bills and receivables are settled.", true, "Timing differences unwind."],
      ["Profit and cash never catch up with each other.", false, "Timing gaps unwind as bills and receivables are settled."]]),
    mc("2.6-09", 1, [
      { q: "A fast-growing toy maker runs short of cash in November despite record profits. What's the likely cause?", a: ["Cash is tied up in stock for the holidays and money stores still owe", "Growth and seasons tie up working capital."],
        d: [["Its profits were made up", "Nothing suggests that."], ["It sold too few toys", "Sales were at a record."]] }]),
    tf("2.6-10", 1, [
      ["Selling on credit means profit can come before the cash.", true, "Revenue is earned at the sale; cash comes when the customer pays."],
      ["Selling on credit means the cash arrives before the sale is made.", false, "Credit means the customer pays later."]]),
    mc("2.6-11", 1, [
      { q: "Which change uses up cash?", a: ["Inventory rising", "Cash is spent on stock not yet sold."],
        d: [["Payables rising", "That keeps cash in the business."], ["Receivables falling", "Collections bring cash in."]] },
      { q: "Which change frees up cash?", a: ["Receivables falling as customers pay", "Collected cash comes in."],
        d: [["Inventory rising", "That ties up cash."], ["Payables falling", "Paying bills uses cash."]] }]),
    tf("2.6-12", 1, [
      ["Lenders and investors look at operating cash flow, not just profit.", true, "Cash pays the bills."],
      ["Only profit matters to lenders.", false, "Lenders care whether there's cash to repay them."]]),
    mc("2.6-13", 1, [
      { q: "A friend says: \"This toy maker made a profit every year, so it can't possibly run short of cash.\" What's wrong with that?", a: ["Profit isn't cash: money tied up in unsold stock and unpaid customer bills can drain it", "Profitable companies can still run out of cash."],
        d: [["Nothing: profitable companies always have cash", "Growing inventory and receivables can soak up all the cash a profit brings."], ["Only companies with losses ever need to borrow", "Profitable companies borrow too, often to fund working capital."]] }]),
    tf("2.6-14", 1, [
      ["A business with growing receivables may report rising profit while its cash stays flat.", true, "The sales haven't been paid for yet."],
      ["Growing receivables always mean more cash right now.", false, "Receivables are cash still to come."]]),
    mc("2.6-15", 1, [
      { q: "A shop buys a lot of stock in October for its holiday sales. In October, compared with profit, its cash flow is probably…", a: ["Lower: cash went into stock not yet sold", "It catches up as the stock sells."],
        d: [["Higher", "Buying stock uses cash."], ["Exactly the same", "Stock purchases move cash before profit."]] }]),
    tf("2.6-16", 1, [
      ["Seasonal businesses often borrow short-term to cover cash tied up before their busy season.", true, "The loan bridges the timing gap."],
      ["A seasonal business never needs to borrow if it's profitable over the year.", false, "Timing gaps within the year can still need funding."]]),

    // ---------- Level 2: Applied ----------
    gen("2.6-20", 2, function (R) {
      var nz = function () { var v; do { v = R.int(-5, 15); } while (!v); return v * 100; }, ni = R.int(10, 50) * 100, ar = nz(), inv = nz(), ap = nz(), ocf = ni - ar - inv + ap, right = sm(R, ocf);
      function ch(x) { return (x >= 0 ? "rose " : "fell ") + m(R, Math.abs(x)); }
      return { q: "Net income is " + m(R, ni) + ". Receivables " + ch(ar) + ", inventory " + ch(inv) + " and payables " + ch(ap) + ". Ignoring other items, what's operating cash flow?",
        a: [right, "Net income − rise in receivables − rise in inventory + rise in payables = " + right + "."],
        d: R.uniq(right, [[sm(R, ni + ar + inv - ap), "The signs are flipped: rising receivables and inventory use cash."], [sm(R, ni), "Working capital changes move cash away from profit."], [sm(R, ni - ar - inv - ap), "Rising payables add to cash."], [sm(R, ni - ar + ap), "Inventory changes count too."], [sm(R, ni - inv + ap), "Receivables changes count too."], [sm(R, ocf + 1000), "Recheck each change."]]).slice(0, 3) };
    }),
    gen("2.6-21", 2, function (R) {
      var a = R.int(2, 30) * 100, b = R.int(2, 30) * 100; if (a === b) b += 100;
      var ch = b - a, right = ch > 0 ? "It used " + m(R, ch) + " of cash" : "It freed " + m(R, -ch) + " of cash";
      var other = ch > 0 ? "It freed " + m(R, ch) + " of cash" : "It used " + m(R, -ch) + " of cash";
      return { q: "Working capital (receivables + inventory − payables) went from " + m(R, a) + " to " + m(R, b) + ". What did that do to cash?",
        a: [right, ch > 0 ? "More money tied up in working capital means less cash." : "Less money tied up means cash released."],
        d: R.uniq(right, [[other, "Check the direction: rising working capital uses cash."], ["Nothing: working capital isn't cash", "Changes in working capital move cash."], ["It used " + m(R, b) + " of cash", "Only the change matters."], ["It freed " + m(R, a) + " of cash", "Only the change matters."]]).slice(0, 3) };
    }),
    gen("2.6-22", 2, function (R) {
      var rev = R.pick([365, 730, 1095, 1460, 3650]) * 1000, days = R.pick([15, 30, 45, 60, 90]), ar = rev / 365 * days, right = days + " days";
      return { q: "Annual revenue is " + R.big(rev) + " and receivables are " + R.big(ar) + ". About how many days do customers take to pay (receivables ÷ revenue × 365)?",
        a: [right, R.big(ar) + " ÷ " + R.big(rev) + " × 365 = " + days + ". This is called days sales outstanding."],
        d: R.uniq(right, [[Math.round(365 / days) + " days", "That's revenue ÷ receivables."], [days * 2 + " days", "Check the calculation."], [Math.round(days / 2) + " days", "Check the calculation."]]) };
    }),
    sc("2.6-23", 2, [
      { s: "A wholesaler doubles its sales from $1m to $2m a year. Customers pay in about 60 days, so receivables are about 1/6 of a year's sales. It keeps about $150k of stock per $1m of sales.",
        p: [{ q: "About how much do receivables rise?", a: ["About $167k", "From about $167k to about $333k."], d: [["About $1m", "Receivables are only about 1/6 of sales."], ["Nothing", "More sales on credit means more receivables."]] },
            { q: "About how much more cash goes into stock?", a: ["About $150k", "From $150k to $300k."], d: [["About $300k", "That's the new total, not the increase."], ["Nothing", "More sales need more stock."]] },
            { q: "What might the wholesaler need, even if its profit doubles?", a: ["Extra funding, such as a credit line, to cover the cash tied up", "Growth eats cash."], d: [["Nothing: profit pays for everything", "The cash is tied up before profit turns into cash."], ["To cut prices", "That doesn't solve the cash timing."]] }] }]),
    tf("2.6-24", 2, [
      ["Days sales outstanding measures how long customers take, on average, to pay.", true, "Receivables ÷ revenue × 365."],
      ["Days sales outstanding measures how many days a year the shop is open.", false, "It measures how long customers take to pay."]]),
    mc("2.6-25", 2, [
      { q: "A company's days sales outstanding rises from 30 to 60 days while sales stay flat. What happened to cash?", a: ["Cash fell: more money is waiting to be collected", "Receivables roughly doubled."],
        d: [["Cash rose", "Slower collection means less cash in hand."], ["Nothing", "Slower collection ties up cash."]] }]),
    tf("2.6-26", 2, [
      ["Stretching payments to suppliers frees cash, but can hurt supplier relationships or cost discounts.", true, "It's a trade-off, not free money."],
      ["Paying suppliers late has no downside.", false, "Suppliers may charge more, cut credit or stop supplying."]]),
    mc("2.6-27", 2, [
      { q: "Which would most improve a company's operating cash flow this year without changing profit?", a: ["Collecting overdue customer bills", "Receivables fall, cash rises."],
        d: [["Raising prices", "That changes profit."], ["Buying extra stock", "That uses cash."]] }]),
    gen("2.6-28", 2, function (R) {
      var ni = R.int(5, 30) * 100, ar = R.int(5, 20) * 100, inv = R.int(5, 20) * 100, ocf = ni - ar - inv, right = sm(R, ocf);
      return { q: "A growing firm earned " + m(R, ni) + " of profit, but its receivables rose " + m(R, ar) + " and its inventory rose " + m(R, inv) + ". Payables didn't change. What's its operating cash flow (ignoring other items)?",
        a: [right, m(R, ni) + " − " + m(R, ar) + " − " + m(R, inv) + " = " + right + (ocf < 0 ? ": profitable, yet burning cash." : ".")],
        d: R.uniq(right, [[sm(R, ni + ar + inv), "Rising receivables and inventory use cash."], [sm(R, ni), "Working capital changes count."], [sm(R, ni - ar), "Inventory rose too."]]) };
    }),
    tf("2.6-29", 2, [
      ["A company can report a loss while its cash rises, if it collects old receivables or cuts inventory.", true, "Working capital can release cash."],
      ["A loss always means cash fell.", false, "Releasing working capital can add cash."]]),
    mc("2.6-30", 2, [
      { q: "Why do banks often ask a business for its receivables ageing report before lending?", a: ["To see how much is owed and how overdue it is, since that's cash still to come", "Old receivables may never be collected."],
        d: [["To check the company's share price", "It's about money owed to the business."], ["Because receivables are liabilities", "Receivables are assets."]] }]),
    tf("2.6-31", 2, [
      ["Inventory that sits unsold for a long time ties up cash and may lose value.", true, "Slow stock is costly."],
      ["Holding more inventory always improves cash flow.", false, "More inventory ties up more cash."]]),
    sc("2.6-32", 2, [
      { s: "Lily's June: profit $200; the PTA owes her $100; she owes the grocer $300. July: no new sales; she pays the grocer and the PTA pays her.",
        p: [{ q: "June's cash change?", a: ["+$400", "$200 − $100 (PTA) + $300 (grocer unpaid)."], d: [["+$200", "Adjust for the PTA and the grocer."], ["+$600", "The PTA's $100 hadn't come in."]] },
            { q: "July's cash change?", a: ["−$200", "+$100 from the PTA − $300 to the grocer."], d: [["+$100", "She paid the grocer too."], ["$0", "Cash moved both ways."]] }] }]),
    mc("2.6-33", 2, [
      { q: "A company says \"we're profitable, so we don't need a credit line\". What's the flaw?", a: ["Profit doesn't guarantee cash on hand when bills are due", "Timing gaps can still need funding."],
        d: [["No flaw: profit is cash", "That's the misconception."], ["Credit lines are illegal for profitable firms", "They're common and legal."]] }]),
    tf("2.6-34", 2, [
      ["Operating cash flow can be higher than profit when payables grow or customers pay in advance.", true, "Cash arrives before it's earned or leaves after."],
      ["Operating cash flow can never be higher than profit.", false, "Payables and customer prepayments can lift it above profit."]]),

    // ---------- Level 3: Desk-level ----------
    gen("2.6-40", 3, function (R) {
      var dso = R.pick([20, 30, 45, 60]), dio = R.pick([15, 30, 45, 60]), dpo = R.pick([10, 20, 30, 45]), ccc = dso + dio - dpo, right = ccc + " days";
      return { q: "Customers take " + dso + " days to pay, stock sits " + dio + " days before it's sold, and the company pays suppliers in " + dpo + " days. What's its cash conversion cycle (DSO + days inventory − days payables)?",
        a: [right, dso + " + " + dio + " − " + dpo + " = " + ccc + ": how long cash is tied up in each sales cycle."],
        d: R.uniq(right, [[(dso + dio + dpo) + " days", "Days payables are subtracted: suppliers fund part of the cycle."], [(dso - dio + dpo) + " days", "Inventory days are added, payables subtracted."], [(dso + dio) + " days", "Subtract the days payables."]]) };
    }),
    gen("2.6-41", 3, function (R) {
      var cogs = R.pick([365, 730, 1825, 3650]) * 1000, k = R.pick([5, 10, 15, 20]), freed = cogs / 365 * k, right = R.big(freed);
      return { q: "A company buys " + R.big(cogs) + " of goods a year from suppliers. If it pays them " + k + " days later than now, about how much cash does it keep in the business?",
        a: [right, R.big(cogs) + " ÷ 365 × " + k + " = " + right + ". A one-off boost, not a lasting profit."],
        d: R.uniq(right, [[R.big(freed * 365 / k / 12), "That's a month's purchases."], [R.big(freed * 2), "Check the calculation."], ["Nothing: paying later doesn't affect cash", "It keeps cash in the business longer."]]) };
    }),
    tf("2.6-42", 3, [
      ["Some businesses, like supermarkets, have negative working capital: customers pay at the till before suppliers are paid.", true, "Their growth can produce cash rather than use it."],
      ["Every business has to tie up cash in working capital to grow.", false, "Businesses paid before they pay suppliers can grow with negative working capital."]]),
    tf("2.6-43", 3, [
      ["A one-off release of working capital can flatter a year's operating cash flow without improving the business.", true, "It can't be repeated forever."],
      ["Cutting receivables once raises operating cash flow every year after that.", false, "The release happens once."]]),
    mc("2.6-44", 3, [
      { q: "An analyst sees receivables growing much faster than revenue for three years. What risk does that suggest?", a: ["Revenue may be booked too aggressively, or customers may not pay", "Profit isn't turning into cash."],
        d: [["Cash is growing faster than profit", "It suggests the opposite."], ["None: receivables are assets", "Assets you can't collect are worth less."]] }]),
    sc("2.6-45", 3, [
      { s: "A furniture maker earns $5m of profit. Over the year its receivables rise $3m, inventory rises $4m and payables rise $1m. Depreciation is $2m.",
        p: [{ q: "What's operating cash flow?", a: ["+$1m", "5 + 2 − 3 − 4 + 1."], d: [["+$15m", "Rising receivables and inventory use cash."], ["+$7m", "Working capital changes count."]] },
            { q: "If it also spent $3m on new machines, what's its free cash flow?", a: ["−$2m", "Operating +1 − capex 3."], d: [["+$4m", "Capex is subtracted."], ["+$2m", "Check the sign."]] },
            { q: "What's the main reason cash lags profit here?", a: ["Growing receivables and inventory", "$7m was tied up in working capital."], d: [["Depreciation", "Depreciation is added back; it helps cash flow here."], ["Payables", "Payables rose, which helped cash."]] }] }]),
    tf("2.6-46", 3, [
      ["Subscription businesses paid up front often collect cash before they earn the revenue, lifting operating cash flow.", true, "Deferred revenue is cash received ahead of revenue."],
      ["Subscription businesses always collect cash after the service is delivered.", false, "Many collect up front."]]),
    mc("2.6-47", 3, [
      { q: "A company's working capital rose $50m, mostly unsold inventory of last year's model. Why might that worry a lender?", a: ["The stock may have to be sold at a discount, so the cash tied up may never fully come back", "Old inventory can lose value."],
        d: [["It means the company has too much cash", "Inventory isn't cash."], ["Inventory is always sold at full price", "Old models often need discounts."]] }]),
    gen("2.6-48", 3, function (R) {
      var rev = R.pick([4, 6, 8, 12]) * 1000000, g = R.pick([25, 50, 100]), dso = R.pick([30, 45, 60, 90]), newRev = rev * (1 + g / 100), d = (newRev - rev) / 365 * dso, right = R.big(Math.round(d / 1000) * 1000);
      return { q: "Revenue grows " + g + "% from " + R.big(rev) + " to " + R.big(newRev) + ". Customers keep taking " + dso + " days to pay. About how much more cash gets tied up in receivables?",
        a: [right, "Extra revenue " + R.big(newRev - rev) + " ÷ 365 × " + dso + " ≈ " + right + "."],
        d: R.uniq(right, [[R.big(Math.round(newRev / 365 * dso / 1000) * 1000), "That's the total receivables, not the increase."], [R.big(newRev - rev), "Only about " + dso + " days of the extra revenue is tied up."], ["Nothing: the days didn't change", "Same days on bigger sales means more receivables."]]) };
    }),
    tf("2.6-49", 3, [
      ["A business can be profitable on paper and still fail if it runs out of cash.", true, "Cash, not profit, pays the bills."],
      ["A business can only fail if it reports losses.", false, "Running out of cash can sink a profitable business."]]),
    mc("2.6-50", 3, [
      { q: "Which pair of figures best shows whether a company's profit is turning into cash?", a: ["Net income and operating cash flow, side by side over several years", "A persistent gap is a warning sign."],
        d: [["Revenue and share price", "Neither measures cash conversion."], ["Total assets and total liabilities", "Those show the balance sheet position."]] }]),
    tf("2.6-51", 3, [
      ["Factoring means selling receivables to a lender for cash now, at a discount.", true, "It turns money owed into cash sooner, for a fee."],
      ["Factoring means borrowing against next year's profit with no cost.", false, "It's selling receivables at a discount."]])
  ]);
})(window.P0Bank);
