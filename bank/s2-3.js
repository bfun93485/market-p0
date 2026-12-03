/* Question bank, skill 2.3: The income statement (D44, D51). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Source behind the facts: SEC, Beginners' Guide to Financial Statements (revenue down to net income; quarterly 10-Q and
   annual 10-K reports). Operating profit is often called EBIT; dividends are paid from profit, not expenses. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function sm(R, x) { return x < 0 ? "−" + m(R, -x) : m(R, x); }
  var LINES = {
    "Cost of goods sold": ["the coffee beans used in drinks it sold", "the lemons used in lemonade it sold", "the wood used to make the chairs it sold", "the phones it bought from the maker and resold"],
    "Operating expenses": ["rent for its offices", "salaries of its marketing team", "an advertising campaign", "the electricity bill for its head office"],
    "Interest expense": ["interest on its bank loan", "interest on the bonds it issued"],
    "Income tax": ["income tax on the year's profit"]
  };
  var LWHY = { "Cost of goods sold": "Direct costs of the products it sold.", "Operating expenses": "Costs of running the business, not tied to each product.",
    "Interest expense": "The cost of borrowing, below operating profit.", "Income tax": "Tax on the profit, taken off near the bottom." };
  B.add("2.3", [
    // ---------- Level 1: Foundation ----------
    tf("2.3-01", 1, [
      ["Revenue, the total of a company's sales, is at the top of the income statement.", true, "It's called the top line."],
      ["Net income is at the top of the income statement.", false, "Net income is the bottom line; revenue is at the top."]]),
    tf("2.3-02", 1, [
      ["Net income is what's left after all costs, interest and taxes.", true, "It's the bottom line."],
      ["Net income is the same as total sales.", false, "Sales are revenue; net income is what's left after costs."]]),
    tf("2.3-03", 1, [
      ["A company can have rising revenue and still lose money.", true, "If its costs grow faster than its sales."],
      ["If revenue goes up, profit must go up too.", false, "Costs can rise faster than revenue."]]),
    mc("2.3-04", 1, [
      { q: "What is gross profit?", a: ["Revenue minus the cost of the goods sold", "Before operating costs, interest and tax."],
        d: [["Revenue minus every cost", "That's closer to net income."], ["Total sales", "That's revenue."]] }]),
    gen("2.3-05", 1, function (R) {
      var rev = R.int(5, 50) * 100, cogs = R.int(2, Math.floor(rev / 100) - 1) * 100, right = m(R, rev - cogs);
      return { q: "A shop's revenue is " + m(R, rev) + " and the cost of the goods it sold is " + m(R, cogs) + ". What's its gross profit?",
        a: [right, m(R, rev) + " − " + m(R, cogs) + " = " + right + "."],
        d: R.uniq(right, [[m(R, rev + cogs), "Subtract the cost, don't add it."], [m(R, rev), "That's revenue, before any costs."], [m(R, cogs), "That's the cost of goods sold."]]) };
    }),
    mc("2.3-06", 1, [
      { q: "Which is an operating expense?", a: ["Rent for the shop", "A cost of running the business."],
        d: [["Sales to customers", "That's revenue."], ["The profit kept at the end", "That's net income."]] },
      { q: "Which is a cost of goods sold?", a: ["The lemons used in lemonade that was sold", "A direct cost of the product."],
        d: [["Interest on a loan", "That's interest expense, lower down."], ["Revenue from sales", "Revenue isn't a cost."]] }]),
    tf("2.3-07", 1, [
      ["The income statement covers a period of time, like a year or a quarter.", true, "It's a video of the period, not a snapshot."],
      ["The income statement shows a single moment, like a photo.", false, "That's the balance sheet."]]),
    mc("2.3-08", 1, [
      { q: "Another name for the income statement is…", a: ["The profit and loss statement (P&L)", "It shows how profit or loss was made."],
        d: [["The balance sheet", "That shows assets, liabilities and equity."], ["The bank statement", "That lists a bank account's transactions."]] }]),
    tf("2.3-09", 1, [
      ["If costs are bigger than revenue, the company reports a loss.", true, "Net income is negative."],
      ["A company always reports a profit as long as it has sales.", false, "Costs can be bigger than sales."]]),
    mc("2.3-10", 1, [
      { q: "Revenue is sometimes called the \"top line\". What's the \"bottom line\"?", a: ["Net income", "What's left at the very bottom."],
        d: [["Gross profit", "That's partway down."], ["Cash in the bank", "Cash isn't on the income statement."]] }]),
    tf("2.3-11", 1, [
      ["Public U.S. companies report income statements every quarter and every year.", true, "In quarterly (10-Q) and annual (10-K) reports to the SEC."],
      ["Companies only report their income once every ten years.", false, "Public companies report quarterly and annually."]]),
    mc("2.3-12", 1, [
      { q: "Lily sells $500 of lemonade; the lemons cost $300; she pays a helper $50. What's her operating profit?", a: ["$150", "$500 − $300 − $50."],
        d: [["$200", "That's gross profit, before the helper."], ["$500", "That's revenue."]] }]),
    mc("2.3-13", 1, [
      { q: "Which is the misconception?", a: ["\"Revenue is profit.\"", "Profit is what's left after costs."],
        d: [["\"Gross profit is revenue minus the cost of goods sold.\"", "That's true."], ["\"Net income is the bottom line.\"", "That's true."]] }]),
    tf("2.3-14", 1, [
      ["Interest on loans is taken off after operating profit.", true, "Operating profit, then interest, then tax."],
      ["Interest on loans is part of revenue.", false, "Interest the company pays is a cost."]]),
    mc("2.3-15", 1, [
      { q: "In what order do these come, from the top?", a: ["Revenue, gross profit, operating profit, net income", "Costs come off step by step."],
        d: [["Net income, operating profit, gross profit, revenue", "That's upside down."], ["Gross profit, revenue, net income, operating profit", "Revenue is at the top."]] }]),
    tf("2.3-16", 1, [
      ["Net income kept in the business adds to equity on the balance sheet.", true, "As retained earnings."],
      ["Net income is added to the company's liabilities.", false, "Kept profit belongs to the owners: equity."]]),

    // ---------- Level 2: Applied ----------
    gen("2.3-20", 2, function (R) {
      var rev = R.int(20, 100) * 100, cogs = Math.round(rev * R.pick([0.4, 0.5, 0.6]) / 100) * 100, opex = Math.round((rev - cogs) * R.pick([0.3, 0.5, 0.7, 1.2]) / 100) * 100, op = rev - cogs - opex, right = sm(R, op);
      return { q: "Revenue " + m(R, rev) + ", cost of goods sold " + m(R, cogs) + ", operating expenses (wages, rent, marketing) " + m(R, opex) + ". What's operating profit?",
        a: [right, m(R, rev) + " − " + m(R, cogs) + " − " + m(R, opex) + " = " + right + (op < 0 ? ": an operating loss." : ".")],
        d: R.uniq(right, [[m(R, rev - cogs), "That's gross profit; operating expenses come off too."], [sm(R, rev - opex), "Don't forget the cost of goods sold."], [m(R, rev + cogs + opex), "Costs are subtracted, not added."]]) };
    }),
    gen("2.3-21", 2, function (R) {
      var op = R.int(20, 80) * 100, intr = R.int(1, 10) * 100, rate = R.pick([20, 25, 30]), pre = op - intr, tax = Math.round(pre * rate / 100), ni = pre - tax, right = m(R, ni);
      return { q: "Operating profit is " + m(R, op) + ". Interest on loans is " + m(R, intr) + ", and tax is " + rate + "% of the profit left after interest. What's net income?",
        a: [right, "Pre-tax profit " + m(R, pre) + "; tax " + m(R, tax) + "; net income " + right + "."],
        d: R.uniq(right, [[m(R, pre), "That's before tax."], [m(R, Math.round(op * (1 - rate / 100))), "Take interest off before working out the tax."], [m(R, op - tax), "Interest comes off too."]]) };
    }),
    gen("2.3-22", 2, function (R) {
      var keys = Object.keys(LINES), line = R.pick(keys), what = R.pick(LINES[line]);
      return { q: "On the income statement, where does this go: " + what + "?", a: [line, LWHY[line]],
        d: keys.filter(function (k) { return k !== line; }).map(function (k) { return [k, LWHY[k]]; }) };
    }),
    gen("2.3-23", 2, function (R) {
      var rev = R.pick([1000, 2000, 4000, 5000, 10000]), gm = R.pick([20, 30, 40, 60, 75]), gp = rev * gm / 100, right = gm + "%";
      return { q: "Revenue is " + m(R, rev) + " and gross profit is " + m(R, gp) + ". What's the gross margin (gross profit ÷ revenue)?",
        a: [right, m(R, gp) + " ÷ " + m(R, rev) + " = " + right + " of each sales dollar is left after the cost of goods."],
        d: R.uniq(right, [[(100 - gm) + "%", "That's the cost of goods sold as a share of revenue."], [Math.round(rev / gp * 100) + "%", "That's upside down."], [gm / 10 + "%", "Check the division."]]) };
    }),
    tf("2.3-24", 2, [
      ["Operating profit is often called EBIT: earnings before interest and taxes.", true, "It's profit from running the business, before financing and tax."],
      ["EBIT means earnings after interest and taxes.", false, "EBIT is before interest and taxes."]]),
    tf("2.3-25", 2, [
      ["Dividends paid to shareholders aren't an expense on the income statement.", true, "They're paid out of profit, reducing retained earnings."],
      ["Dividends are an operating expense, like rent.", false, "Dividends come out of profit; they aren't an expense."]]),
    tf("2.3-26", 2, [
      ["Buying a machine for cash isn't an expense on the income statement right away.", true, "It's recorded as an asset, and its cost is spread over its useful life."],
      ["A $100,000 machine is a $100,000 expense in the month it's bought.", false, "Its cost is spread over the years it's used."]]),
    sc("2.3-27", 2, [
      { s: "Lily's stand for July: lemonade sales $600; lemons used $350; helper's pay $60; interest on her uncle's loan $10; tax $40.",
        p: [{ q: "What's gross profit?", a: ["$250", "$600 − $350."], d: [["$600", "That's revenue."], ["$190", "That's after the helper: operating profit."]] },
            { q: "What's operating profit?", a: ["$190", "$250 − $60."], d: [["$250", "The helper's pay comes off too."], ["$140", "That's after interest and tax."]] },
            { q: "What's net income?", a: ["$140", "$190 − $10 − $40."], d: [["$190", "Interest and tax still come off."], ["$180", "Tax comes off too."]] }] }]),
    mc("2.3-28", 2, [
      { q: "Two coffee shops each have $1 million of revenue. Shop A's net income is $100,000; Shop B's is $20,000. What does that tell you?", a: ["Shop A keeps more of each sales dollar as profit", "Same revenue, different costs."],
        d: [["They're equally profitable, since revenue is the same", "Profit depends on costs too."], ["Shop B sells more coffee", "Their revenue is the same."]] }]),
    tf("2.3-29", 2, [
      ["\"Earnings\" in the news usually means net income.", true, "As in \"earnings per share\" and \"earnings season\"."],
      ["\"Earnings\" always means revenue.", false, "Earnings usually means net income, after costs."]]),
    mc("2.3-30", 2, [
      { q: "Revenue rose 20% but net income fell. What's a likely reason?", a: ["Costs rose faster than revenue", "Profit is what's left after costs."],
        d: [["Revenue was counted twice", "There's no reason to assume an error."], ["Net income can't fall if revenue rises", "It can, if costs rise more."]] }]),
    gen("2.3-31", 2, function (R) {
      var rev = R.int(10, 40) * 100, cost = rev + R.int(1, 10) * 100, right = "A loss of " + m(R, cost - rev);
      return { q: "A startup's revenue is " + m(R, rev) + " and its total costs, including tax, are " + m(R, cost) + ". What's its bottom line?",
        a: [right, m(R, rev) + " − " + m(R, cost) + " = −" + m(R, cost - rev) + ": a net loss."],
        d: R.uniq(right, [["A profit of " + m(R, cost - rev), "Costs are bigger than revenue."], ["A profit of " + m(R, rev), "That's revenue, before costs."], ["Zero: startups don't report losses", "Losses are reported like profits."]]) };
    }),
    tf("2.3-32", 2, [
      ["Income tax is worked out on profit after interest, so borrowing can lower a company's tax bill.", true, "Interest is generally deductible, within limits."],
      ["Tax is charged on revenue, before any costs.", false, "Income tax is on profit, after costs and interest."]]),
    mc("2.3-33", 2, [
      { q: "Why does the income statement show several profit lines instead of just one?", a: ["Each shows a different layer: product profit, running the business, then after financing and tax", "It helps find where money is made or lost."],
        d: [["Because companies can pick their favourite one", "All of them are reported."], ["Because the numbers don't add up otherwise", "It's about showing each layer of costs."]] }]),
    tf("2.3-34", 2, [
      ["A company can make an operating profit but a net loss if its interest costs are big enough.", true, "Heavy borrowing can eat the operating profit."],
      ["If operating profit is positive, net income must be positive too.", false, "Interest and taxes can turn it into a loss."]]),

    // ---------- Level 3: Desk-level ----------
    gen("2.3-40", 3, function (R) {
      var rev = R.int(50, 200) * 1000, cogs = Math.round(rev * R.pick([0.45, 0.55, 0.65]) / 1000) * 1000, opex = Math.round(rev * R.pick([0.15, 0.2, 0.25]) / 1000) * 1000,
        intr = R.int(1, 5) * 1000, rate = R.pick([21, 25]), pre = rev - cogs - opex - intr, tax = Math.round(pre * rate / 100), ni = pre - tax, right = sm(R, ni);
      return { q: "Revenue " + m(R, rev) + "; cost of goods sold " + m(R, cogs) + "; operating expenses " + m(R, opex) + "; interest " + m(R, intr) + "; tax " + rate + "% of pre-tax profit. What's net income?",
        a: [right, "Gross profit " + m(R, rev - cogs) + " → operating profit " + sm(R, rev - cogs - opex) + " → pre-tax " + sm(R, pre) + " → tax " + sm(R, tax) + " → net income " + right + "."],
        d: R.uniq(right, [[sm(R, pre), "That's before tax."], [sm(R, rev - cogs - opex), "That's operating profit, before interest and tax."], [m(R, rev - cogs), "That's gross profit."]]) };
    }),
    gen("2.3-41", 3, function (R) {
      var rev = R.pick([2000, 4000, 5000, 8000, 10000]) * 1000, nm = R.pick([2, 5, 8, 10, 15, 20, 25]), ni = rev * nm / 100, right = nm + "%";
      return { q: "A company had revenue of " + R.big(rev) + " and net income of " + R.big(ni) + ". What's its net margin (net income ÷ revenue)?",
        a: [right, R.big(ni) + " ÷ " + R.big(rev) + " = " + right + ": it keeps " + nm + " cents of profit from each sales dollar."],
        d: R.uniq(right, [[(100 - nm) + "%", "That's the share eaten by costs."], [nm * 10 + "%", "Check the division."], [Math.round(rev / ni) + "%", "That's revenue ÷ net income."]]) };
    }),
    mc("2.3-42", 3, [
      { q: "Grocery chains often have net margins of a few percent; big software firms can have 25% or more. Why can both be good businesses?", a: ["A grocer sells huge volumes on thin margins; software sells each extra copy at almost no cost", "Margins depend on the business model."],
        d: [["Because margins don't matter at all", "They matter, but compare within an industry."], ["Because grocers report their margins wrongly", "Thin margins are normal for grocers."]] }]),
    tf("2.3-43", 3, [
      ["Analysts often compare operating margin across companies in the same industry to judge efficiency.", true, "Operating profit ÷ revenue strips out financing and tax differences."],
      ["Operating margin can only be compared between companies in different industries.", false, "It's most useful within the same industry."]]),
    mc("2.3-44", 3, [
      { q: "A company's net income jumped because it sold a factory at a big gain. Why might analysts set that aside?", a: ["It's a one-time gain, not profit the business will keep earning", "They look for repeatable earnings."],
        d: [["Because gains are illegal", "Gains are legal and reported."], ["Because factories aren't assets", "Factories are assets; the point is that the gain won't repeat."]] }]),
    sc("2.3-45", 3, [
      { s: "Sunny Cup Coffee's year (in $ thousands): revenue 500, cost of goods sold 150, operating expenses 210, depreciation 50, interest 10, tax 20.",
        p: [{ q: "What's gross profit?", a: ["350", "500 − 150."], d: [["500", "That's revenue."], ["130", "That's after operating expenses."]] },
            { q: "What's operating profit (EBIT)?", a: ["90", "350 − 210 − 50."], d: [["140", "Depreciation is an operating cost too."], ["350", "That's gross profit."]] },
            { q: "What's net income?", a: ["60", "90 − 10 − 20."], d: [["90", "Interest and tax still come off."], ["80", "Tax comes off too."]] }] }]),
    tf("2.3-46", 3, [
      ["In earnings season, a company's share price can fall even when its profit beats forecasts.", true, "For example, if its guidance for the next quarter disappoints."],
      ["A profit above forecasts always makes the share price rise.", false, "Guidance, quality of the beat and expectations matter too."]]),
    mc("2.3-47", 3, [
      { q: "Revenue grew 10%, but gross margin fell from 40% to 30%. What happened?", a: ["The cost of each product rose faster than prices, squeezing profit per sale", "Gross margin shows profit per sales dollar after product costs."],
        d: [["The company sold fewer products", "Revenue grew."], ["Interest costs went up", "Interest is below gross profit."]] }]),
    gen("2.3-48", 3, function (R) {
      var pre = R.int(20, 100) * 1000, rate = R.pick([20, 21, 25, 30]), tax = pre * rate / 100, right = m(R, pre - tax);
      return { q: "A company's profit before tax is " + m(R, pre) + " and its tax rate is " + rate + "%. What's net income?",
        a: [right, m(R, pre) + " × (1 − " + rate + "%) = " + right + "."],
        d: R.uniq(right, [[m(R, tax), "That's the tax."], [m(R, pre + tax), "Tax is subtracted."], [m(R, pre), "That's before tax."]]) };
    }),
    tf("2.3-49", 3, [
      ["A company can report positive net income while its cash falls.", true, "Profit and cash differ: that's the next lesson, accrual accounting."],
      ["Net income is the same as the change in a company's cash.", false, "Profit isn't cash; timing differences make them differ."]]),
    mc("2.3-50", 3, [
      { q: "A desk analyst says a company's \"operating leverage is high\". What does that mean for profit when sales rise 10%?", a: ["Profit rises by more than 10%, because many costs stay fixed", "Fixed costs magnify the effect of sales changes on profit."],
        d: [["Profit rises exactly 10%", "Fixed costs make profit move more than sales."], ["Profit falls", "Higher sales with fixed costs usually lift profit more."]] }]),
    tf("2.3-51", 3, [
      ["Income statements compare the current period with the same period a year earlier, so trends can be seen.", true, "Year-over-year comparisons are standard."],
      ["Income statements only ever show one period, with nothing to compare.", false, "They show prior periods side by side."]])
  ]);
})(window.P0Bank);
