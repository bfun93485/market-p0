/* Question bank, skill 2.7: Depreciation (D44, D52). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: FASB ASC 360 (property, plant and equipment: cost less depreciation, impairment when value
   isn't recoverable; land isn't depreciated) and ASC 350 (amortization of finite-lived intangibles). Tax depreciation can
   differ from book depreciation (e.g. accelerated methods). The $10 depreciation drill matches the research report. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function md(R, x) { return R.money(x, x % 1 ? 2 : 0); }
  B.add("2.7", [
    // ---------- Level 1: Foundation ----------
    gen("2.7-01", 1, function (R) {
      var yrs = R.pick([2, 4, 5, 8, 10]), dep = R.int(1, 20) * 1000, cost = dep * yrs, right = m(R, dep);
      return { q: "A machine costs " + m(R, cost) + ", will be used for " + yrs + " years and be worth nothing at the end. What's the straight-line depreciation each year?",
        a: [right, m(R, cost) + " ÷ " + yrs + " = " + right + "."],
        d: R.uniq(right, [[m(R, cost), "That puts the whole cost in one year."], [m(R, cost * yrs), "Divide by the years; don't multiply."], [m(R, dep * 2), "Check the division."]]) };
    }),
    tf("2.7-02", 1, [
      ["Depreciation spreads the cost of a long-term asset over the years it's used.", true, "Each year carries a share."],
      ["Depreciation puts the whole cost of a machine into the year it's bought.", false, "It spreads the cost over its useful life."]]),
    tf("2.7-03", 1, [
      ["Depreciation lowers profit but uses no cash in the year it's recorded.", true, "The cash left when the asset was bought."],
      ["Depreciation is a cash payment made each year.", false, "No cash moves when depreciation is recorded."]]),
    tf("2.7-04", 1, [
      ["Depreciation isn't money set aside to replace the machine.", true, "No savings account is created."],
      ["Depreciation is a savings fund for the next machine.", false, "That's the misconception: it's an accounting cost, not savings."]]),
    tf("2.7-05", 1, [
      ["Depreciation doesn't track the asset's market price.", true, "It follows a plan for spreading cost."],
      ["Depreciation is the fall in an asset's resale value each year.", false, "It's a planned share of cost, not a market price."]]),
    mc("2.7-06", 1, [
      { q: "Where does the cash spent on a new roaster appear?", a: ["Investing, as capital expenditure, when it's bought", "Once, up front."],
        d: [["Operating, a bit each year", "The yearly piece is depreciation, which isn't cash."], ["It never appears", "It's capex in investing."]] }]),
    mc("2.7-07", 1, [
      { q: "A shop's net income is $30 after a $20 depreciation charge on its oven. Ignoring everything else, what's its operating cash flow?", a: ["$50: the $20 is added back because no cash left for it this year", "The oven's cash went out when it was bought; depreciation spreads that cost over its life."],
        d: [["$10", "Depreciation is added back, not subtracted again."], ["$30", "That leaves depreciation in, though no cash was paid for it this year."]] }]),
    tf("2.7-08", 1, [
      ["On the balance sheet, an asset's value falls by its depreciation each year.", true, "Its book value goes down."],
      ["An asset's balance-sheet value rises each year it's depreciated.", false, "Depreciation reduces book value."]]),
    mc("2.7-09", 1, [
      { q: "Sunny Cup's $250,000 roaster lasts five years with nothing left at the end. What's yearly depreciation?", a: ["$50,000", "$250,000 ÷ 5."],
        d: [["$250,000", "That's the whole cost."], ["$5,000", "Check the division."]] }]),
    tf("2.7-10", 1, [
      ["Land usually isn't depreciated, because it doesn't wear out.", true, "Buildings on it are depreciated; the land isn't."],
      ["Land is depreciated over 10 years like a machine.", false, "Land generally isn't depreciated."]]),
    mc("2.7-11", 1, [
      { q: "Which is the misconception?", a: ["\"Depreciation is a savings fund.\"", "No cash is set aside."],
        d: [["\"Depreciation lowers profit.\"", "That's true."], ["\"Depreciation uses no cash this year.\"", "That's true."]] },
      { q: "Which is the misconception?", a: ["\"Depreciation is how much the machine's market price fell.\"", "It's a planned share of cost."],
        d: [["\"Depreciation spreads cost over useful life.\"", "That's true."], ["\"Depreciation is added back in cash flow.\"", "That's true."]] }]),
    tf("2.7-12", 1, [
      ["Useful life is an estimate of how long the business expects to use the asset.", true, "Managers estimate it."],
      ["Useful life is set by law at exactly five years for every asset.", false, "It's an estimate that varies by asset."]]),
    mc("2.7-13", 1, [
      { q: "Why spread a machine's cost over its life instead of counting it all at once?", a: ["It earns money over many years, so its cost is matched to those years", "Matching cost with the revenue it helps earn."],
        d: [["To hide the cost", "It's still fully counted, just over time."], ["Because the machine is free after year one", "It still costs money; the cost is spread."]] }]),
    tf("2.7-14", 1, [
      ["Bought intangible assets like patents are spread over their useful life too; that's called amortization.", true, "Depreciation for things you can't touch."],
      ["Patents are never spread over time.", false, "Finite-lived intangibles are amortized."]]),
    mc("2.7-15", 1, [
      { q: "A van costs $30,000 and lasts 5 years. In year one, which is true?", a: ["Cash falls $30,000; profit falls $6,000", "Capex now; depreciation each year."],
        d: [["Cash falls $6,000; profit falls $30,000", "That's the wrong way round."], ["Cash and profit both fall $30,000", "Profit only carries one year's share."]] }]),
    tf("2.7-16", 1, [
      ["Depreciation is a real cost, even though it uses no cash this year.", true, "The asset is being used up."],
      ["Because it uses no cash, depreciation isn't a real cost.", false, "The asset is wearing out; the cost is real."]]),

    // ---------- Level 2: Applied ----------
    gen("2.7-20", 2, function (R) {
      var yrs = R.pick([4, 5, 8, 10]), dep = R.int(2, 20) * 1000, salv = R.int(1, 10) * 1000, cost = dep * yrs + salv, right = m(R, dep);
      return { q: "Equipment costs " + m(R, cost) + ", lasts " + yrs + " years and is expected to be worth " + m(R, salv) + " at the end. What's straight-line depreciation each year?",
        a: [right, "(" + m(R, cost) + " − " + m(R, salv) + ") ÷ " + yrs + " = " + right + "."],
        d: R.uniq(right, [[m(R, Math.round(cost / yrs)), "Subtract the leftover value first."], [m(R, Math.round((cost + salv) / yrs)), "Subtract the leftover value; don't add it."], [m(R, cost - salv), "Divide by the years."]]) };
    }),
    gen("2.7-21", 2, function (R) {
      var yrs = R.pick([5, 8, 10]), dep = R.int(2, 20) * 1000, cost = dep * yrs, k = R.int(1, yrs - 1), right = m(R, cost - dep * k);
      return { q: "A " + m(R, cost) + " machine is depreciated straight-line over " + yrs + " years to zero. What's its book value after " + k + " year" + (k > 1 ? "s" : "") + "?",
        a: [right, m(R, cost) + " − " + k + " × " + m(R, dep) + " = " + right + "."],
        d: R.uniq(right, [[m(R, dep * k), "That's the depreciation so far, not what's left."], [m(R, cost), "Depreciation lowers book value."], [m(R, cost - dep * (k + 1)), "Count the years again."]]) };
    }),
    gen("2.7-22", 2, function (R) {
      var ni = R.int(10, 80) * 100, d = R.int(1, 30) * 100, right = m(R, ni + d);
      return { q: "Net income is " + m(R, ni) + " after " + m(R, d) + " of depreciation. Ignoring working capital, what's operating cash flow?",
        a: [right, "Add back the non-cash cost: " + m(R, ni) + " + " + m(R, d) + "."],
        d: R.uniq(right, [[m(R, ni - d), "Depreciation is added back."], [m(R, ni), "Add back depreciation."], [m(R, ni + 2 * d), "Add it back once."]]) };
    }),
    sc("2.7-23", 2, [
      { s: "Sunny Cup buys its $250,000 roaster at the start of year one, paying cash. It will use it for five years and expects nothing left at the end.",
        p: [{ q: "Year one: how much cash leaves for the roaster?", a: ["$250,000", "All of it, at the start."], d: [["$50,000", "That's year one's depreciation."], ["$0", "It was paid in cash."]] },
            { q: "Year one: how much depreciation lowers profit?", a: ["$50,000", "One-fifth of the cost."], d: [["$250,000", "The cost is spread over five years."], ["$0", "Depreciation starts when it's used."]] },
            { q: "Year two: how much cash leaves for the roaster?", a: ["$0", "It was paid for in year one; year two only has depreciation."], d: [["$50,000", "That's depreciation, which isn't cash."], ["$250,000", "It was only bought once."]] }] }]),
    tf("2.7-24", 2, [
      ["Accumulated depreciation is the total depreciation charged on an asset so far.", true, "Cost − accumulated depreciation = book value."],
      ["Accumulated depreciation is cash the company has saved.", false, "It's a running total of cost used up, not cash."]]),
    mc("2.7-25", 2, [
      { q: "Two identical trucks: Company A expects to use it 5 years, Company B 10 years. Which shows more depreciation each year?", a: ["Company A", "Same cost spread over fewer years."],
        d: [["Company B", "Longer life means smaller yearly depreciation."], ["They're the same", "Useful life changes the yearly charge."]] }]),
    tf("2.7-26", 2, [
      ["A longer estimated useful life lowers yearly depreciation and raises reported profit.", true, "That's why estimates matter to analysts."],
      ["Changing useful life has no effect on profit.", false, "It changes yearly depreciation, so it changes profit."]]),
    gen("2.7-27", 2, function (R) {
      var book = R.int(5, 40) * 1000, price = book + R.int(-10, 10) * 1000; if (price === book) price += 2000; if (price <= 0) price = 1000;
      var g = price - book, right = g > 0 ? "A gain of " + m(R, g) : "A loss of " + m(R, -g);
      return { q: "A machine with a book value of " + m(R, book) + " is sold for " + m(R, price) + ". What shows up on the income statement?",
        a: [right, "Price − book value. (The " + m(R, price) + " of cash is an investing inflow.)"],
        d: R.uniq(right, [[g > 0 ? "A loss of " + m(R, g) : "A gain of " + m(R, -g), "Check the direction: price minus book value."], ["Revenue of " + m(R, price), "Selling equipment isn't revenue."], ["Nothing", "The gain or loss is reported."]]) };
    }),
    tf("2.7-28", 2, [
      ["Selling an old machine for cash shows the cash in investing, and any gain or loss on the income statement.", true, "The gain is price minus book value."],
      ["Selling an old machine is revenue in the operating section.", false, "The cash is investing; only the gain or loss hits profit."]]),
    mc("2.7-29", 2, [
      { q: "What does \"D&A\" in company reports stand for?", a: ["Depreciation and amortization", "Spreading the cost of physical and intangible assets."],
        d: [["Debt and assets", "It's depreciation and amortization."], ["Dividends and acquisitions", "It's depreciation and amortization."]] }]),
    tf("2.7-30", 2, [
      ["A company that stops investing in new equipment can see depreciation fall and profit rise for a while, even as its machines age.", true, "Analysts watch capex versus depreciation."],
      ["Lower depreciation always means a healthier business.", false, "It can mean the company has stopped investing."]]),
    mc("2.7-31", 2, [
      { q: "Capex has been well below depreciation for years. What might that suggest?", a: ["The company isn't replacing its equipment as fast as it wears out", "Future spending may need to jump."],
        d: [["It's investing heavily for growth", "That would show capex above depreciation."], ["Its cash flow is being understated", "It suggests underinvestment."]] }]),
    gen("2.7-32", 2, function (R) {
      var cost = R.pick([10, 20, 30, 40, 50]) * 1000, rate = R.pick([20, 25, 40]), y1 = cost * rate / 100, right = m(R, y1);
      return { q: "A company uses an accelerated method that charges " + rate + "% of the remaining book value each year. Equipment costs " + m(R, cost) + ". What's year-one depreciation?",
        a: [right, rate + "% × " + m(R, cost) + " = " + right + ". Accelerated methods charge more early on."],
        d: R.uniq(right, [[m(R, cost * (1 - rate / 100)), "That's the book value left, not the charge."], [m(R, cost), "Only " + rate + "% is charged."], [m(R, y1 * (1 - rate / 100)), "That's year two's charge."]]) };
    }),
    tf("2.7-33", 2, [
      ["An impairment is a one-off write-down when an asset suddenly loses value, separate from regular depreciation.", true, "Also non-cash."],
      ["Impairment is just another word for yearly depreciation.", false, "It's a separate, one-off write-down."]]),
    mc("2.7-34", 2, [
      { q: "Depreciation of $50 is added back in operating cash flow. Does that mean depreciation creates $50 of cash?", a: ["No: it only undoes a cost that used no cash", "Adding back isn't creating cash."],
        d: [["Yes: more depreciation means more cash", "Not by itself (except a tax saving, a later lesson)."], ["Yes, but only for small companies", "It never creates cash itself."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("2.7-40", 3, function (R) {
      var d = R.int(1, 50) * 1000, t = R.pick([20, 21, 25, 30]), shield = d * t / 100, right = md(R, shield);
      return { q: "A company deducts " + m(R, d) + " of depreciation for tax at a " + t + "% tax rate. How much tax does that save?",
        a: [right, m(R, d) + " × " + t + "% = " + right + ". The \"depreciation tax shield\": the one way depreciation affects cash."],
        d: R.uniq(right, [[m(R, d), "Only the tax saved is cash."], [md(R, d - shield), "That's the after-tax cost."], ["Nothing: depreciation never affects cash", "It lowers taxable profit, so less tax is paid."]]) };
    }),
    gen("2.7-41", 3, function (R) {
      var x = R.pick([10, 20, 40, 100, 200]), t = R.pick([20, 25, 30]), dni = x * (1 - t / 100), dc = x * t / 100;
      var right = "Net income −" + md(R, dni) + "; cash +" + md(R, dc);
      return { q: "Depreciation rises by " + m(R, x) + " (deductible for tax) and the tax rate is " + t + "%. What happens to net income and cash?",
        a: [right, "Profit falls by the after-tax cost; cash rises by the tax saved, since depreciation itself uses no cash."],
        d: [["Net income −" + m(R, x) + "; cash −" + m(R, x), "Depreciation uses no cash, and it cuts tax."], ["Net income −" + md(R, dni) + "; cash −" + md(R, dni), "Cash goes up by the tax saved."], ["No change to either", "Profit and tax both change."]] };
    }),
    tf("2.7-42", 3, [
      ["A company's tax depreciation can differ from the depreciation in its financial statements.", true, "Tax rules often allow faster depreciation."],
      ["Tax depreciation must always equal book depreciation.", false, "They often differ."]]),
    mc("2.7-43", 3, [
      { q: "A company quietly lengthens the useful life of its fleet from 5 to 8 years. What should an analyst notice?", a: ["Yearly depreciation falls, lifting profit without any change in the business", "An estimate change, not better performance."],
        d: [["Cash flow improves", "Depreciation isn't cash; only reported profit changes."], ["Nothing: estimates don't matter", "They change profit."]] }]),
    tf("2.7-44", 3, [
      ["Airlines and railways tend to have large depreciation because they own costly long-lived equipment.", true, "Capital-intensive industries carry big D&A."],
      ["Software companies always have higher depreciation than airlines.", false, "Capital-heavy businesses usually depreciate far more."]]),
    sc("2.7-45", 3, [
      { s: "A delivery company buys 10 vans for $40,000 each, paid in cash, expected to last 5 years with $5,000 left in each at the end.",
        p: [{ q: "What's the yearly depreciation for the fleet?", a: ["$70,000", "($40,000 − $5,000) ÷ 5 × 10 vans."], d: [["$80,000", "Subtract the leftover value first."], ["$7,000", "That's one van."]] },
            { q: "What's the fleet's book value after 2 years?", a: ["$260,000", "$400,000 − 2 × $70,000."], d: [["$330,000", "That's after one year."], ["$140,000", "That's depreciation so far."]] },
            { q: "Where does the $400,000 appear in year one?", a: ["Investing cash flow, as capex", "Paid once, up front."], d: [["Operating cash flow", "Capex is investing."], ["The income statement", "Only depreciation hits profit."]] }] }]),
    mc("2.7-46", 3, [
      { q: "Why do investors watch EBITDA (earnings before interest, taxes, depreciation and amortization)?", a: ["It shows operating profit before non-cash D&A, but it ignores the cash spent on capex", "Useful, but not cash (lesson 2.9)."],
        d: [["Because it's the same as cash flow", "It ignores capex and working capital."], ["Because it includes all costs", "It leaves out D&A, interest and tax."]] }]),
    tf("2.7-47", 3, [
      ["Goodwill from acquisitions isn't amortized under U.S. GAAP for public companies; it's tested for impairment instead.", true, "Finite-lived intangibles are amortized; goodwill is tested."],
      ["Goodwill is depreciated over five years like a van.", false, "Public companies test it for impairment instead."]]),
    gen("2.7-48", 3, function (R) {
      var ebit = R.int(20, 100) * 1000, d = R.int(5, 40) * 1000, right = m(R, ebit + d);
      return { q: "Operating profit (EBIT) is " + m(R, ebit) + " after " + m(R, d) + " of depreciation and amortization. What's EBITDA?",
        a: [right, "Add D&A back to EBIT: " + m(R, ebit) + " + " + m(R, d) + "."],
        d: R.uniq(right, [[m(R, ebit - d), "D&A is added back, not subtracted."], [m(R, ebit), "Add back the D&A."], [m(R, d), "Start from EBIT."]]) };
    }),
    tf("2.7-49", 3, [
      ["An impairment write-down lowers profit and the asset's value but uses no cash.", true, "It's non-cash, like depreciation."],
      ["An impairment means the company pays cash to the asset's seller.", false, "It's a non-cash write-down."]]),
    mc("2.7-50", 3, [
      { q: "In an interview you're asked: \"Depreciation goes up $10. Walk me through the statements (25% tax).\" What's the cash effect?", a: ["Cash rises $2.50, from paying less tax", "Net income −$7.50, add back $10: +$2.50."],
        d: [["Cash falls $10", "Depreciation itself uses no cash."], ["Cash falls $7.50", "Add back the $10 of depreciation."]] }]),
    tf("2.7-51", 3, [
      ["Straight-line depreciation charges the same amount each year; accelerated methods charge more in the early years.", true, "Total depreciation over the life is the same."],
      ["Accelerated depreciation charges more in total over the asset's life.", false, "It shifts the timing; the total is the same."]])
  ]);
})(window.P0Bank);
