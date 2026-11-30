/* Question bank, skill 2.5: The cash flow statement (D44, D52). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: FASB ASC 230 (U.S. GAAP: interest paid and received, and dividends received, are operating;
   dividends paid are financing; most companies use the indirect method; non-cash investing and financing are disclosed
   separately); SEC, Beginners' Guide to Financial Statements. Sunny Cup's year one matches the research report's model. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function sm(R, x) { return (x < 0 ? "−" : "+") + m(R, Math.abs(x)); }
  var ITEMS = {
    Operating: [["Cash from customers for goods it sold", 1], ["Paying suppliers for stock", -1], ["Paying staff wages", -1], ["Paying income tax", -1], ["Paying interest on a bank loan", -1], ["Receiving interest on its savings", 1]],
    Investing: [["Buying a new delivery van", -1], ["Selling an old machine", 1], ["Buying another company", -1], ["Building a new factory", -1]],
    Financing: [["Taking out a bank loan", 1], ["Repaying a loan", -1], ["Selling new shares to investors", 1], ["Paying dividends to shareholders", -1], ["Buying back its own shares", -1]]
  };
  var WHY = { Operating: "Cash from running the business.", Investing: "Cash for long-term assets bought or sold.", Financing: "Cash from or to lenders and owners." };
  B.add("2.5", [
    // ---------- Level 1: Foundation ----------
    gen("2.5-01", 1, function (R) {
      var sec = R.pick(["Operating", "Investing", "Financing"]), it = R.pick(ITEMS[sec]);
      return { q: "Which section of the cash flow statement? \"" + it[0] + "\"", a: [sec, WHY[sec]],
        d: ["Operating", "Investing", "Financing"].filter(function (x) { return x !== sec; }).map(function (x) { return [x, WHY[x]]; }) };
    }),
    tf("2.5-02", 1, [
      ["The cash flow statement has three sections: operating, investing and financing.", true, "Every cash movement fits one of them."],
      ["The cash flow statement has three sections: assets, liabilities and equity.", false, "Those are the balance sheet's parts."]]),
    tf("2.5-03", 1, [
      ["Buying equipment for cash is capital expenditure, shown in investing.", true, "Capex: cash spent on long-term assets."],
      ["Buying equipment is shown as an operating expense on the cash flow statement.", false, "It's an investing outflow: capital expenditure."]]),
    tf("2.5-04", 1, [
      ["Borrowing money brings in cash but isn't income.", true, "It's financing cash; the loan has to be repaid."],
      ["A new bank loan counts as revenue.", false, "Borrowing is financing, not revenue."]]),
    mc("2.5-05", 1, [
      { q: "What does the cash flow statement show?", a: ["The actual cash that came in and went out over a period", "Sorted into operating, investing and financing."],
        d: [["The company's profit for the period", "That's the income statement."], ["What the company owns on one day", "That's the balance sheet."]] }]),
    tf("2.5-06", 1, [
      ["Paying dividends to shareholders is a financing outflow.", true, "Cash going back to the owners."],
      ["Paying dividends is an operating expense.", false, "Dividends are financing cash, not a cost of running the business."]]),
    mc("2.5-07", 1, [
      { q: "Lily's summer: operating +$105, investing −$400, financing +$1,200. How did her cash change?", a: ["+$905", "$105 − $400 + $1,200."],
        d: [["+$1,705", "The cart was cash going out: subtract it."], ["+$105", "That's only the operating cash."]] }]),
    tf("2.5-08", 1, [
      ["A company can have a profit and still see its cash fall.", true, "Cash and profit are measured differently."],
      ["If a company makes a profit, its cash must rise.", false, "Investing, financing and timing can all make cash fall."]]),
    mc("2.5-09", 1, [
      { q: "What is capital expenditure (capex)?", a: ["Cash spent on long-term assets like equipment and buildings", "It's in the investing section."],
        d: [["Cash raised from new shares", "That's financing."], ["Money spent on wages", "That's operating."]] }]),
    tf("2.5-10", 1, [
      ["Selling new shares to investors brings in financing cash.", true, "Money from the owners."],
      ["Selling new shares is an investing inflow.", false, "It's financing: cash from owners."]]),
    mc("2.5-11", 1, [
      { q: "Which is the misconception?", a: ["\"The cash flow statement just repeats the income statement.\"", "It tracks actual cash, which differs from profit."],
        d: [["\"Capex is in investing.\"", "That's true."], ["\"Dividends paid are financing.\"", "That's true."]] }]),
    tf("2.5-12", 1, [
      ["The cash flow statement covers a period, like a year, not a single day.", true, "Like the income statement."],
      ["The cash flow statement is a snapshot of one day.", false, "It covers a period."]]),
    mc("2.5-13", 1, [
      { q: "Which section usually matters most for judging whether a business makes money from what it does?", a: ["Operating cash flow", "Cash from running the business itself."],
        d: [["Financing cash flow", "Raising money isn't earning it."], ["Investing cash flow", "That's about long-term assets."]] }]),
    tf("2.5-14", 1, [
      ["Repaying a loan is a financing outflow.", true, "Cash back to the lender."],
      ["Repaying a loan is an operating expense.", false, "Repaying the loan itself is financing; only its interest is an expense."]]),
    mc("2.5-15", 1, [
      { q: "Lily buys a $400 cart with cash. Where does that show up?", a: ["Investing: −$400", "A long-term asset bought."],
        d: [["Operating: −$400", "The cart lasts years; it isn't a day-to-day cost."], ["Financing: −$400", "Financing is lenders and owners."]] }]),
    tf("2.5-16", 1, [
      ["Most companies start the operating section from net income and adjust it to cash.", true, "That's called the indirect method."],
      ["The operating section always starts from revenue.", false, "Most companies start from net income."]]),

    // ---------- Level 2: Applied ----------
    gen("2.5-20", 2, function (R) {
      var sec = R.pick(["Operating", "Investing", "Financing"]), it = R.pick(ITEMS[sec]), dir = it[1] > 0 ? "cash in" : "cash out", right = sec + ", " + dir;
      var all = []; ["Operating", "Investing", "Financing"].forEach(function (s) { ["cash in", "cash out"].forEach(function (d) { all.push(s + ", " + d); }); });
      var others = R.shuffle(all.filter(function (x) { return x !== right; })).slice(0, 3);
      return { q: "Where, and which way? \"" + it[0] + "\"", a: [right, WHY[sec]], d: others.map(function (x) { return [x, x.indexOf(sec) === 0 ? "Right section; check the direction of the cash." : "Check the section: " + WHY[sec].toLowerCase()]; }) };
    }),
    gen("2.5-21", 2, function (R) {
      var o = R.int(-10, 30) * 100, i = -R.int(1, 25) * 100, f = R.int(-10, 20) * 100, ch = o + i + f, right = sm(R, ch);
      return { q: "Operating " + sm(R, o) + ", investing " + sm(R, i) + ", financing " + sm(R, f) + ". What's the change in cash?",
        a: [right, "Add the three sections: " + right + "."],
        d: R.uniq(right, [[sm(R, o - i + f), "Investing was an outflow; keep its sign."], [sm(R, o), "That's only operating."], [sm(R, o + i - f), "Keep financing's sign."], [sm(R, o + i), "Financing counts too."], [sm(R, o - i - f), "Keep each section's sign."], [sm(R, -(o + i + f)), "Check the overall sign."]]).slice(0, 3) };
    }),
    gen("2.5-22", 2, function (R) {
      var b = R.int(1, 20) * 100, o = R.int(1, 30) * 100, i = -R.int(1, 20) * 100, f = R.int(-5, 15) * 100, e = b + o + i + f;
      if (e < 0) { f += -e + 100; e = b + o + i + f; }
      var right = m(R, e);
      return { q: "A shop started the year with " + m(R, b) + " of cash. Operating " + sm(R, o) + ", investing " + sm(R, i) + ", financing " + sm(R, f) + ". What's its cash at year-end?",
        a: [right, m(R, b) + " " + sm(R, o + i + f) + " = " + right + "."],
        d: R.uniq(right, [[m(R, o + i + f), "That's the change; add the starting cash."], [m(R, b + o - i + f), "Investing was an outflow."], [m(R, b + o), "Investing and financing count too."]]) };
    }),
    gen("2.5-23", 2, function (R) {
      var o = R.int(1, 30) * 100, i = -R.int(1, 20) * 100, f = R.int(-10, 20) * 100, ch = o + i + f, right = sm(R, f);
      return { q: "Cash changed by " + sm(R, ch) + ". Operating cash flow was " + sm(R, o) + " and investing " + sm(R, i) + ". What was financing cash flow?",
        a: [right, sm(R, ch) + " − (" + sm(R, o) + " " + sm(R, i) + ") = " + right + "."],
        d: R.uniq(right, [[sm(R, -f), "Check the sign."], [sm(R, ch - o), "Investing counts too."], [sm(R, ch + o + i), "Subtract the other two sections."], [sm(R, ch - i), "Operating counts too."], [sm(R, f + 500), "Change in cash = operating + investing + financing."], [sm(R, f - 500), "Change in cash = operating + investing + financing."]]).slice(0, 3) };
    }),
    tf("2.5-24", 2, [
      ["A growing company often has negative investing cash flow, because it's buying equipment and buildings.", true, "Spending on growth shows as investing outflows."],
      ["Negative investing cash flow always means a company is failing.", false, "It often means it's investing to grow."]]),
    sc("2.5-25", 2, [
      { s: "Sunny Cup Coffee's year one (in $ thousands): customers paid 470; it paid 370 for beans, wages, rent, interest and tax; it bought a roaster for 250; it borrowed 200; the owners put in 90.",
        p: [{ q: "What's operating cash flow?", a: ["+100", "470 − 370."], d: [["+470", "Cash paid out for running the business counts too."], ["−150", "That subtracts the roaster too; it's investing."]] },
            { q: "What's financing cash flow?", a: ["+290", "200 loan + 90 from the owners."], d: [["+200", "The owners' 90 is financing too."], ["+40", "The roaster isn't financing."]] },
            { q: "How did cash change over the year?", a: ["+140", "100 − 250 + 290."], d: [["+100", "Investing and financing count too."], ["+640", "The roaster was an outflow."]] }] }]),
    mc("2.5-26", 2, [
      { q: "A startup lost money but its cash rose. What's the most likely reason?", a: ["It raised money from investors or lenders (financing inflow)", "Financing cash isn't profit."],
        d: [["Its losses added to cash", "Losses don't add cash."], ["It bought a lot of equipment", "That uses cash."]] }]),
    tf("2.5-27", 2, [
      ["Buying back its own shares is a financing outflow.", true, "Cash returned to owners."],
      ["Buying back shares is an investing outflow, like buying another company's stock.", false, "Buying back its own shares is financing."]]),
    mc("2.5-28", 2, [
      { q: "Under U.S. accounting rules, where does interest paid on a loan go?", a: ["Operating", "U.S. GAAP puts interest paid in operating, even though the loan itself is financing."],
        d: [["Financing", "The loan's principal is financing; the interest paid is operating under U.S. GAAP."], ["Investing", "It isn't a long-term asset."]] }]),
    tf("2.5-29", 2, [
      ["Selling an old machine for cash is an investing inflow.", true, "A long-term asset sold."],
      ["Selling an old machine counts as operating revenue.", false, "It's investing cash, not sales of what the business makes."]]),
    mc("2.5-30", 2, [
      { q: "A company's operating cash flow is negative year after year, but financing keeps bringing cash in. What's the worry?", a: ["The business itself isn't producing cash; it depends on outside money to survive", "If lenders or investors stop, cash runs out."],
        d: [["None: cash is cash", "Where it comes from matters."], ["It's investing too much", "The issue is operating cash flow."]] }]),
    gen("2.5-31", 2, function (R) {
      var ni = R.int(5, 40) * 100, d = R.int(1, 10) * 100, right = m(R, ni + d);
      return { q: "Net income is " + m(R, ni) + " and depreciation (a cost that used no cash this year) is " + m(R, d) + ". With no other adjustments, what's operating cash flow?",
        a: [right, "Start from net income and add back the non-cash cost: " + m(R, ni) + " + " + m(R, d) + "."],
        d: R.uniq(right, [[m(R, ni - d), "Depreciation is added back, not subtracted."], [m(R, ni), "Add back the depreciation."], [m(R, d), "Start from net income."]]) };
    }),
    tf("2.5-32", 2, [
      ["Investing and financing cash never appear in net income.", true, "Borrowing, repaying and buying equipment move cash, not profit (directly)."],
      ["Every cash movement also appears on the income statement.", false, "Borrowing and capex move cash without being income or expense."]]),
    mc("2.5-33", 2, [
      { q: "Why do investors watch operating cash flow closely?", a: ["It's harder to dress up than profit, since it counts actual cash", "Profit relies more on estimates and timing."],
        d: [["Because it's always bigger than profit", "It can be bigger or smaller."], ["Because it includes all borrowing", "Borrowing is financing."]] }]),
    tf("2.5-34", 2, [
      ["A company that pays a big dividend can see its cash fall even in a profitable year.", true, "Dividends are a financing outflow."],
      ["Dividends don't affect a company's cash.", false, "They're cash paid out: a financing outflow."]]),

    // ---------- Level 3: Desk-level ----------
    gen("2.5-40", 3, function (R) {
      var nz = function () { var v; do { v = R.int(-5, 10); } while (!v); return v * 100; }, ni = R.int(10, 60) * 100, d = R.int(1, 15) * 100, ar = nz(), inv = nz(), ap = nz(), ocf = ni + d - ar - inv + ap, right = sm(R, ocf);
      function ch(x) { return (x >= 0 ? "rose " : "fell ") + m(R, Math.abs(x)); }
      return { q: "Net income " + m(R, ni) + "; depreciation " + m(R, d) + "; receivables " + ch(ar) + "; inventory " + ch(inv) + "; payables " + ch(ap) + ". What's operating cash flow?",
        a: [right, "Net income + depreciation − rise in receivables − rise in inventory + rise in payables."],
        d: R.uniq(right, [[sm(R, ni + d + ar + inv - ap), "Signs flipped: rising receivables and inventory use cash."], [sm(R, ni + d), "Working capital changes count too."], [sm(R, ni - d - ar - inv + ap), "Depreciation is added back."], [sm(R, ni - ar - inv + ap), "Add back the depreciation."], [sm(R, ni + d - ar - inv - ap), "Rising payables add to cash."], [sm(R, ocf + 1000), "Recheck each adjustment."]]).slice(0, 3) };
    }),
    gen("2.5-41", 3, function (R) {
      var ocf = R.int(10, 80) * 100, capex = R.int(5, 100) * 100, fcf = ocf - capex, right = sm(R, fcf);
      return { q: "Operating cash flow is " + m(R, ocf) + " and capital expenditure is " + m(R, capex) + ". What's free cash flow (operating cash flow − capex)?",
        a: [right, m(R, ocf) + " − " + m(R, capex) + " = " + right + (fcf < 0 ? ": the business spent more on assets than it generated." : ".")],
        d: R.uniq(right, [[sm(R, ocf + capex), "Capex is subtracted."], [sm(R, -fcf), "Check the sign."], [m(R, ocf), "Capex comes off."]]) };
    }),
    tf("2.5-42", 3, [
      ["Buying equipment paid directly with a new loan, with no cash moving, is disclosed separately as a non-cash activity.", true, "It doesn't appear in the three sections, but it's reported."],
      ["Every investing and financing deal appears in the three sections, even when no cash moves.", false, "Non-cash deals are disclosed separately."]]),
    tf("2.5-43", 3, [
      ["Stock-based pay to staff is a real cost but uses no cash, so it's added back in operating cash flow.", true, "Like depreciation, it's non-cash."],
      ["Stock-based pay is paid in cash, so it's subtracted twice.", false, "It's paid in shares, not cash; it's added back."]]),
    mc("2.5-44", 3, [
      { q: "A company's net income has grown for years while its operating cash flow stayed flat. What should an analyst ask?", a: ["Is profit being lifted by accruals, such as growing receivables, rather than real cash?", "Persistent gaps are an earnings-quality warning."],
        d: [["Nothing: rising profit is what matters", "Cash shows whether profit is real."], ["Whether it pays enough dividends", "Dividends don't explain the gap."]] }]),
    tf("2.5-45", 3, [
      ["Under U.S. GAAP, dividends a company receives from its investments are operating cash flow.", true, "Dividends received and interest received are operating; dividends paid are financing."],
      ["Under U.S. GAAP, dividends received are always financing inflows.", false, "Dividends received are operating; dividends paid are financing."]]),
    sc("2.5-46", 3, [
      { s: "A software startup reports: net loss −$2m; operating cash flow +$1m; investing −$0.5m; financing +$4m (a new funding round).",
        p: [{ q: "How can operating cash flow be positive with a net loss?", a: ["Customers pay up front (deferred revenue) and some costs are non-cash", "Cash can arrive before revenue is earned."], d: [["It can't; it's an error", "Timing and non-cash costs make it possible."], ["The funding round is in operating", "Funding is financing."]] },
            { q: "How much did cash change?", a: ["+$4.5m", "1 − 0.5 + 4."], d: [["+$2.5m", "Use the cash flows, not the net loss."], ["+$5.5m", "Investing was an outflow."]] }] }]),
    mc("2.5-47", 3, [
      { q: "A company sells its headquarters for cash and leases it back. Operating cash flow is unchanged, but total cash jumps. Where's the jump?", a: ["Investing inflow from the sale", "Selling a long-term asset is investing."],
        d: [["Operating inflow", "Selling property isn't operating."], ["Financing inflow", "In this simple view it's the sale of an asset: investing."]] }]),
    gen("2.5-48", 3, function (R) {
      var o = R.int(20, 80) * 100, cap = R.int(10, 60) * 100, div = R.int(1, 20) * 100, bb = R.int(0, 20) * 100, net = o - cap - div - bb, right = sm(R, net);
      return { q: "Operating cash flow " + m(R, o) + ", capex " + m(R, cap) + ", dividends paid " + m(R, div) + ", share buybacks " + m(R, bb) + ", no borrowing. How did cash change?",
        a: [right, m(R, o) + " − " + m(R, cap) + " − " + m(R, div) + " − " + m(R, bb) + " = " + right + "."],
        d: R.uniq(right, [[sm(R, o - cap), "Dividends and buybacks are cash out too."], [sm(R, o - cap + div + bb), "Dividends and buybacks are outflows."], [sm(R, o), "Capex, dividends and buybacks all use cash."]]) };
    }),
    tf("2.5-49", 3, [
      ["A cash flow statement's net change in cash must match the change in cash on the balance sheet.", true, "That's how the statements tie together (lesson 2.8)."],
      ["The cash flow statement and the balance sheet can show different ending cash.", false, "They must match."]]),
    mc("2.5-50", 3, [
      { q: "Why might a company time big supplier payments just after its year-end?", a: ["To make operating cash flow for the year look stronger", "Timing tricks can flatter one period's cash flow."],
        d: [["Because it's required by law", "There's no such rule."], ["To raise its revenue", "Supplier payments don't change revenue."]] }]),
    tf("2.5-51", 3, [
      ["Free cash flow, operating cash flow minus capex, is cash a business could return to owners or use to pay debt.", true, "Lesson 2.9 goes deeper."],
      ["Free cash flow is the same as net income.", false, "It's operating cash flow minus capex."]])
  ]);
})(window.P0Bank);
