/* Question bank, skill 2.4: Accrual accounting (D44, D51). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: FASB Conceptual Framework (Concepts Statement No. 8) and ASC 606 (revenue recognized when, or as,
   the promise to the customer is satisfied); SEC, Beginners' Guide to Financial Statements; Sloan (The Accounting Review,
   1996) on accruals persisting less than cash flows; SEC 2004-105 (Bristol-Myers Squibb channel stuffing). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November"];
  function m(R, x) { return R.money(x, 0); }
  function sm(R, x) { return x < 0 ? "−" + m(R, -x) : "+" + m(R, x); }
  B.add("2.4", [
    // ---------- Level 1: Foundation ----------
    gen("2.4-01", 1, function (R) {
      var i = R.int(0, 9), lag = R.pick([1, 2]), j = Math.min(i + lag, 10), x = R.int(1, 20) * 50, right = MON[i];
      return { q: "A bakery delivers " + m(R, x) + " of cakes to a café in " + MON[i] + ". The café pays in " + MON[j] + ". Under accrual accounting, in which month is the " + m(R, x) + " revenue?",
        a: [right, "Revenue counts when it's earned, when the cakes are delivered."],
        d: [[MON[j], "That's when the cash arrives: cash-basis timing."], ["Half in each month", "It's earned all at once, on delivery."], ["Only at the end of the year", "It belongs to the month it was earned."]] };
    }),
    tf("2.4-02", 1, [
      ["Under accrual accounting, revenue counts when it's earned, not when the cash arrives.", true, "Delivery, not payment, decides the timing."],
      ["Under accrual accounting, revenue counts only when the customer pays.", false, "That's cash-basis accounting."]]),
    tf("2.4-03", 1, [
      ["A sale on credit creates an asset called accounts receivable until the customer pays.", true, "Money the business expects to collect."],
      ["A sale on credit isn't recorded until the customer pays.", false, "It's recorded as revenue and a receivable right away."]]),
    tf("2.4-04", 1, [
      ["Costs count when they're incurred to earn revenue, even if they're paid later.", true, "Lemons used in June are a June cost."],
      ["Costs count only when the bill is paid.", false, "Under accruals they count when incurred."]]),
    mc("2.4-05", 1, [
      { q: "Lily's lemons are used in June, but she pays the grocer in July. Until she pays, the $300 she owes is…", a: ["Accounts payable, a liability", "Money the stand owes."],
        d: [["Accounts receivable, an asset", "Receivables are owed to the stand."], ["Revenue", "It's a cost owed, not a sale."]] }]),
    tf("2.4-06", 1, [
      ["Profit and cash can be different in the same month.", true, "Timing differences between earning and getting paid."],
      ["Profit for a month always equals the cash that came in that month.", false, "Accruals make them differ."]]),
    mc("2.4-07", 1, [
      { q: "What's the difference between accrual and cash-basis accounting?", a: ["Accrual records revenue and costs when earned and incurred; cash basis records them when cash moves", "Same deals, different timing."],
        d: [["They're the same thing", "They time revenue and costs differently."], ["Cash basis is required for public companies", "Public companies use accrual accounting."]] }]),
    tf("2.4-08", 1, [
      ["Companies reporting under U.S. accounting rules (GAAP) use accrual accounting.", true, "It shows performance better than cash timing alone."],
      ["Public companies are required to use cash-basis accounting.", false, "GAAP financial statements use accruals."]]),
    mc("2.4-09", 1, [
      { q: "A gym sells a one-year membership for $600 in January, paid up front. When does it earn the $600?", a: ["Month by month, $50 a month, as it provides the gym", "Revenue follows the service."],
        d: [["All in January, when the cash arrives", "The service is delivered over the year."], ["All in December, at the end", "It's earned as each month passes."]] }]),
    tf("2.4-10", 1, [
      ["Cash a customer pays in advance is a liability until the business delivers.", true, "It's called deferred (or unearned) revenue."],
      ["Cash paid in advance is revenue as soon as it arrives.", false, "It's earned only when the goods or service are delivered."]]),
    mc("2.4-11", 1, [
      { q: "Lily's June: sales $500 ($100 of it billed to the PTA), lemons $300 (not yet paid). What's June's profit?", a: ["$200", "$500 − $300, whatever the cash timing."],
        d: [["$400", "That's the cash collected, not profit."], ["$100", "Profit counts all June sales and June's costs."]] }]),
    mc("2.4-12", 1, [
      { q: "In March, Lily sells $400 of lemonade to a café on credit; it will pay in April. Her cash didn't move, so she says the sale added nothing to March's profit. What did she get wrong?", a: ["Revenue counts when it's earned, so March shows the $400 sale even though the cash comes in April", "Profit and cash differ because of timing."],
        d: [["Nothing: profit is the cash that came in", "That's cash-basis thinking; accrual accounting records the sale when it's earned."], ["The sale should be recorded as a debt, not revenue", "The café owes her: that's a receivable, an asset, and the sale is revenue."]] }]),
    tf("2.4-13", 1, [
      ["Under accrual accounting, a business can show a profit in a month when its cash fell.", true, "Credit sales and early payments shift cash timing."],
      ["If a business shows a profit, its cash must have gone up that month.", false, "Profit and cash can move differently."]]),
    mc("2.4-14", 1, [
      { q: "Many very small businesses keep books on a cash basis. Why?", a: ["It's simpler: just record cash in and out", "But it can mislead about performance in any one month."],
        d: [["Because it's always more accurate", "It can misstate when revenue and costs really happen."], ["Because accruals are illegal for small businesses", "They're allowed; cash basis is just simpler."]] }]),
    tf("2.4-15", 1, [
      ["Over a long enough time, total profit and total cash from a business's deals tend to even out.", true, "Accruals shift timing; they don't create money."],
      ["Accrual accounting lets a business create profit that never turns into cash.", false, "It changes timing, not the totals (unless customers never pay)."]]),
    mc("2.4-16", 1, [
      { q: "A plumber fixes a leak on 30 June and sends the bill on 2 July. Under accruals, the revenue belongs to…", a: ["June, when the work was done", "Earned when the service was provided."],
        d: [["July, when the bill went out", "The bill's date doesn't decide it."], ["Whenever the customer pays", "That's cash-basis timing."]] }]),

    // ---------- Level 2: Applied ----------
    gen("2.4-20", 2, function (R) {
      var fee = R.pick([120, 240, 360, 600, 900, 1200, 2400]), right = m(R, fee / 12);
      return { q: "A software company sells a " + m(R, fee) + " one-year subscription, paid up front on 1 March. How much revenue does it record in March?",
        a: [right, m(R, fee) + " ÷ 12 months = " + right + " a month, as the service is provided."],
        d: R.uniq(right, [[m(R, fee), "The cash came in March, but the service runs all year."], ["$0", "One month of service was provided in March."], [m(R, fee / 4), "That's three months' worth."]]) };
    }),
    gen("2.4-21", 2, function (R) {
      var fee = R.pick([120, 240, 360, 600, 1200, 2400]), k = R.int(2, 10), left = fee - fee / 12 * k, right = m(R, left);
      return { q: "A " + m(R, fee) + " one-year subscription was paid up front. After " + k + " months of service, how much is still deferred revenue (a liability)?",
        a: [right, (12 - k) + " months of service are still owed: " + (12 - k) + " × " + m(R, fee / 12) + " = " + right + "."],
        d: R.uniq(right, [[m(R, fee / 12 * k), "That's the part already earned."], [m(R, fee), "Some of it has been earned already."], ["$0, since the cash was paid", "Paid isn't the same as earned."]]) };
    }),
    gen("2.4-22", 2, function (R) {
      var x = R.int(10, 50) * 100, y = R.int(1, Math.floor(x / 100) - 1) * 100, right = m(R, x - y);
      return { q: "This month a wholesaler made " + m(R, x) + " of sales on credit. Customers have paid " + m(R, y) + " of it so far. What's left in accounts receivable?",
        a: [right, m(R, x) + " − " + m(R, y) + " = " + right + " still to collect."],
        d: R.uniq(right, [[m(R, y), "That's what's been collected."], [m(R, x), "Some has been paid already."], [m(R, x + y), "Payments reduce what's owed."]]) };
    }),
    gen("2.4-23", 2, function (R) {
      var w = R.int(5, 40) * 100, right = "December, as an expense of " + m(R, w);
      return { q: "Staff earn " + m(R, w) + " of wages in the last week of December, paid on 5 January. Under accruals, when is the wage cost recorded?",
        a: [right, "The work was done in December; until payday the amount is a liability (accrued wages)."],
        d: [["January, when it's paid", "That's cash-basis timing."], ["Half in each month", "The work was all done in December."], ["Never: wages aren't a cost", "Wages are an operating expense."]] };
    }),
    tf("2.4-24", 2, [
      ["Matching means recording costs in the same period as the revenue they helped earn.", true, "Lemons are matched to the lemonade they made."],
      ["Matching means recording every cost in the month it's paid.", false, "Matching ties costs to the revenue they helped earn."]]),
    mc("2.4-25", 2, [
      { q: "An airline sells you a ticket in March for a flight in July. Until July, the airline records the ticket money as…", a: ["A liability (unearned revenue): it still owes you the flight", "It becomes revenue when you fly."],
        d: [["Revenue in March", "It isn't earned until the flight."], ["An asset called receivables", "You've already paid; nothing is owed to the airline."]] }]),
    tf("2.4-26", 2, [
      ["Unused gift cards are a liability for the store until they're spent.", true, "The store owes goods to the card holder."],
      ["A store counts gift card sales as revenue the day it sells the card.", false, "Revenue comes when the card is used; until then it's a liability."]]),
    sc("2.4-27", 2, [
      { s: "Lily's June and July. June: she sells $500 of lemonade ($400 cash, $100 billed to the PTA) and uses $300 of lemons bought on credit. July: she pays the grocer $300 and the PTA pays her $100. No other activity.",
        p: [{ q: "What's June's profit?", a: ["$200", "$500 of revenue − $300 of lemons."], d: [["$400", "That's June's cash in."], ["$500", "That's revenue, before the cost of the lemons."]] },
            { q: "How did cash change in July?", a: ["It fell $200", "−$300 to the grocer + $100 from the PTA."], d: [["It rose $100", "She also paid the grocer $300."], ["No change", "Cash moved both ways."]] },
            { q: "Over June and July together, how did cash change?", a: ["It rose $200, matching the profit", "+$400 in June, −$200 in July."], d: [["It rose $400", "July's payments count too."], ["It rose $500", "The lemons had to be paid for."]] }] }]),
    mc("2.4-28", 2, [
      { q: "A company's receivables keep growing much faster than its sales. What might that signal?", a: ["Customers are slow to pay, or sales are being booked too early", "Profit isn't turning into cash."],
        d: [["Sales are turning into cash faster", "Growing receivables means slower collection."], ["Nothing at all", "It's a classic warning sign."]] }]),
    tf("2.4-29", 2, [
      ["A prepaid expense, like insurance paid a year ahead, is an asset that's used up month by month.", true, "Each month's share becomes an expense."],
      ["Insurance paid a year ahead is all an expense on the day it's paid.", false, "It's spread over the months it covers."]]),
    mc("2.4-30", 2, [
      { q: "A builder finishes a house for a buyer in May but gets paid in August. A friend says the builder had \"no income in May\". What's wrong with that?", a: ["The revenue was earned in May; only the cash came later", "Earning and getting paid are different moments."],
        d: [["Nothing: income is when cash arrives", "That's cash-basis thinking."], ["The revenue belongs to the day the contract was signed", "It's earned when the work is delivered."]] }]),
    gen("2.4-31", 2, function (R) {
      var cashSales = R.int(2, 10) * 100, credit = R.int(1, 6) * 100, rev = cashSales + credit, right = m(R, rev);
      return { q: "In April a shop made " + m(R, cashSales) + " of cash sales and " + m(R, credit) + " of sales on credit, to be paid in May. What's April's revenue?",
        a: [right, "Both were earned in April: " + m(R, cashSales) + " + " + m(R, credit) + "."],
        d: R.uniq(right, [[m(R, cashSales), "Credit sales are earned in April too."], [m(R, credit), "Cash sales count too."], [m(R, rev + credit), "Count each sale once."]]) };
    }),
    tf("2.4-32", 2, [
      ["Accrued expenses are costs already incurred but not yet paid, shown as a liability.", true, "Like wages earned but not yet paid."],
      ["Accrued expenses are costs paid in advance.", false, "Those are prepaid expenses, an asset."]]),
    mc("2.4-33", 2, [
      { q: "Which pair is both a liability?", a: ["Deferred revenue and accrued wages", "Owed service and owed pay."],
        d: [["Accounts receivable and prepaid rent", "Both are assets."], ["Cash and inventory", "Both are assets."]] }]),
    tf("2.4-34", 2, [
      ["A fast-growing business selling on credit can be very profitable yet short of cash.", true, "Its cash is tied up in receivables and stock."],
      ["A business growing quickly and profitably can never run short of cash.", false, "Growth can tie up cash in receivables and inventory."]]),

    // ---------- Level 3: Desk-level ----------
    gen("2.4-40", 3, function (R) {
      var rev = R.int(10, 40) * 100, credit = R.int(1, Math.floor(rev / 100) - 1) * 100, cost = R.int(4, Math.floor(rev / 100) - 1) * 100, unpaid = R.int(1, Math.floor(cost / 100) - 1) * 100;
      var profit = rev - cost, cash = (rev - credit) - (cost - unpaid), right = sm(R, cash);
      return { q: "This month: revenue " + m(R, rev) + " (of which " + m(R, credit) + " is still owed by customers) and costs " + m(R, cost) + " (of which " + m(R, unpaid) + " isn't paid yet). Profit is " + m(R, profit) + ". How did cash change?",
        a: [right, "Cash in " + m(R, rev - credit) + " − cash out " + m(R, cost - unpaid) + " = " + right + "."],
        d: R.uniq(right, [[sm(R, profit), "That's profit; cash differs because of credit and unpaid bills."], [sm(R, rev - credit), "Some costs were paid in cash too."],
          [sm(R, cash - unpaid), "The unpaid bills haven't left the bank yet."], [sm(R, cash + credit), "Customers still owe " + m(R, credit) + "; that cash hasn't come in."]]) };
    }),
    gen("2.4-41", 3, function (R) {
      var P = R.pick([1200, 2400, 3600, 6000, 12000]), k = R.int(2, 9), right = m(R, P - P / 12 * k);
      return { q: "On 1 January a shop pays " + m(R, P) + " for a full year's rent. How much is still a prepaid asset after " + k + " months?",
        a: [right, (12 - k) + " months remain × " + m(R, P / 12) + " = " + right + "."],
        d: R.uniq(right, [[m(R, P / 12 * k), "That's the rent already used up (expensed)."], [m(R, P), "Some months have been used."], ["$0, since it was paid", "Paid ahead means an asset until used."]]) };
    }),
    gen("2.4-42", 3, function (R) {
      var cashIn = R.int(5, 20) * 100, credit = R.int(1, 8) * 100, prepaidIn = R.int(1, 5) * 100;
      var accrual = cashIn + credit, cashBasis = cashIn + prepaidIn, right = m(R, accrual);
      return { q: "In May a firm delivered " + m(R, cashIn) + " of work paid in cash and " + m(R, credit) + " of work billed for June payment. It also received " + m(R, prepaidIn) + " in advance for work in July. What's May's accrual-basis revenue?",
        a: [right, "Only work delivered in May counts: " + m(R, cashIn) + " + " + m(R, credit) + "."],
        d: R.uniq(right, [[m(R, cashBasis), "That's cash-basis: cash received in May."], [m(R, cashIn + credit + prepaidIn), "The advance isn't earned until July."], [m(R, cashIn), "Billed work delivered in May counts too."]]) };
    }),
    mc("2.4-43", 3, [
      { q: "Under the U.S. revenue standard (ASC 606), when is revenue recognized?", a: ["When, or as, the company satisfies its promise to deliver goods or services to the customer", "A five-step model ties revenue to delivery."],
        d: [["When the contract is signed", "Signing creates the promise; revenue follows delivery."], ["When the customer's cash clears", "That's cash timing."]] }]),
    tf("2.4-44", 3, [
      ["Research has found that profits made up of large accruals tend to persist less than profits backed by cash.", true, "Sloan (1996): investors historically underweighted that difference."],
      ["Accrual-heavy profits are always more reliable than cash-backed profits.", false, "Research suggests cash-backed profits tend to persist more."]]),
    mc("2.4-45", 3, [
      { q: "A drug company pushed extra stock onto wholesalers to book sales early, and settled SEC charges in 2004. What is this practice called?", a: ["Channel stuffing", "Shipping more than customers need to pull revenue forward."],
        d: [["Hedging", "Hedging reduces risk."], ["Accrued wages", "That's an unpaid labour cost."]] }]),
    tf("2.4-46", 3, [
      ["Companies estimate the share of receivables they won't collect and record it as a cost (bad-debt expense).", true, "Receivables are shown net of an allowance."],
      ["Every receivable is assumed to be paid in full, forever.", false, "Companies estimate and record expected bad debts."]]),
    sc("2.4-47", 3, [
      { s: "A magazine sells 10,000 one-year digital subscriptions at $60 each in January, all paid up front. It delivers 12 monthly issues through the year.",
        p: [{ q: "How much cash came in during January?", a: ["$600,000", "10,000 × $60."], d: [["$50,000", "That's January's revenue."], ["$0", "Subscribers paid up front."]] },
            { q: "How much revenue does it record in January?", a: ["$50,000", "One month's share: $600,000 ÷ 12."], d: [["$600,000", "That's the cash; the issues come over the year."], ["$0", "January's issue was delivered."]] },
            { q: "What's the deferred revenue at the end of January?", a: ["$550,000", "11 issues still owed."], d: [["$600,000", "January's issue has been delivered."], ["$50,000", "That's what's been earned."]] }] }]),
    mc("2.4-48", 3, [
      { q: "A company's net income has risen for three years, but its operating cash flow has fallen each year. What should an analyst check?", a: ["Whether receivables or inventory are building up, or revenue is being booked aggressively", "Profit that never turns into cash is a red flag."],
        d: [["Nothing: rising profit is all that matters", "Cash shows whether profit is real."], ["Whether the share price went up", "That doesn't explain the gap."]] }]),
    tf("2.4-49", 3, [
      ["For long projects, like building a ship, revenue can be recognized gradually as the work progresses.", true, "Revenue follows the delivery of the promise over time."],
      ["A shipbuilder records all the revenue on the day it signs the contract.", false, "Revenue follows the work, not the signing."]]),
    mc("2.4-50", 3, [
      { q: "Which statement shows how profit turns (or doesn't turn) into cash?", a: ["The cash flow statement", "It starts from net income and adjusts for timing differences (next lessons)."],
        d: [["The income statement", "It shows profit, not cash."], ["A share certificate", "That isn't a financial statement."]] }]),
    tf("2.4-51", 3, [
      ["Accruals require estimates, such as bad debts and how long equipment lasts, so they can be misused to flatter profit.", true, "That's why analysts compare profit with cash."],
      ["Accrual accounting has no estimates or judgement in it.", false, "Many accruals rely on estimates."]])
  ]);
})(window.P0Bank);
