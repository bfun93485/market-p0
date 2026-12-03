/* Question bank, skill 3.4: Profit margins (D44, D56). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Gross margin = gross profit ÷ revenue; operating margin = operating profit ÷ revenue; net margin = net income ÷ revenue.
   Sunny Cup's year one (in $ thousands): revenue 500, gross profit 350 (70%), operating profit 90 (18%), net income 60 (12%).
   Typical levels differ by business model: supermarket chains usually earn net margins of a few percent; large software
   companies often 20% or more. 1 basis point = 0.01 percentage points. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("3.4", [
    // ---------- Level 1: Foundation ----------
    gen("3.4-01", 1, function (R) {
      var rev = R.pick([200, 400, 500, 800, 1000, 2000]) * 1000, gm = R.pick([20, 25, 30, 40, 45, 60, 70, 75]), gp = rev * gm / 100, right = gm + "%";
      return { q: "Revenue is " + m(R, rev) + " and gross profit is " + m(R, gp) + ". What's the gross margin?",
        a: [right, m(R, gp) + " ÷ " + m(R, rev) + " = " + right + "."],
        d: R.uniq(right, [[(100 - gm) + "%", "That's the cost of goods as a share of revenue."], [k(rev / gp * 100) + "%", "That's upside down."], [k(gm / 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.4-02", 1, [
      ["Gross margin = gross profit ÷ revenue.", true, "What's left of each sales dollar after the cost of goods."],
      ["Gross margin = revenue ÷ gross profit.", false, "That's upside down."]]),
    mc("3.4-03", 1, [
      { q: "Which margin is after running costs like wages and rent, but before interest and tax?", a: ["Operating margin", "Operating profit ÷ revenue."],
        d: [["Gross margin", "That's only after the cost of goods."], ["Net margin", "That's after interest and tax too."]] },
      { q: "Which margin is only after the direct cost of the goods sold?", a: ["Gross margin", "Gross profit ÷ revenue."],
        d: [["Operating margin", "That's after running costs too."], ["Net margin", "That's after everything."]] }]),
    tf("3.4-04", 1, [
      ["For most companies, net margin is lower than operating margin, because interest and tax come off.", true, "More costs, smaller margin."],
      ["Net margin is usually higher than gross margin.", false, "More costs come off before net income."]]),
    gen("3.4-05", 1, function (R) {
      var rev = R.pick([100, 250, 400, 500, 800, 1000]) * 1000, nm = R.pick([2, 3, 5, 8, 10, 12, 15, 20]), ni = rev * nm / 100, right = nm + "%";
      return { q: "Revenue is " + m(R, rev) + " and net income is " + m(R, ni) + ". What's the net margin?",
        a: [right, m(R, ni) + " ÷ " + m(R, rev) + " = " + right + "."],
        d: R.uniq(right, [[(nm * 10) + "%", "Check the division."], [(100 - nm) + "%", "That's the share that went on costs."], [k(nm / 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.4-06", 1, [
      ["Supermarket chains usually have thin net margins.", true, "A few cents of each dollar, on huge volumes."],
      ["Supermarket chains usually have the fattest margins of any industry.", false, "Theirs are among the thinnest."]]),
    mc("3.4-07", 1, [
      { q: "Big software companies can have high margins mainly because…", a: ["Each extra copy costs almost nothing to make", "Once it's built, selling more is cheap."],
        d: [["They don't pay their staff", "Staff are their biggest cost."], ["They pay no taxes", "They pay tax like other companies."]] }]),
    tf("3.4-08", 1, [
      ["A company with more revenue isn't necessarily the better business.", true, "What matters is how much of each dollar it keeps."],
      ["The company with more revenue is always the better business.", false, "That's the misconception this lesson fixes."]]),
    mc("3.4-09", 1, [
      { q: "Sunny Cup's year one: revenue 500 and gross profit 350 (in $ thousands). What's its gross margin?", a: ["70%", "350 ÷ 500."],
        d: [["30%", "That's the cost of goods' share."], ["143%", "That's upside down."]] },
      { q: "Sunny Cup's year one: revenue 500 and net income 60 (in $ thousands). What's its net margin?", a: ["12%", "60 ÷ 500."],
        d: [["18%", "That's the operating margin (90 ÷ 500)."], ["60%", "Divide by revenue."]] }]),
    tf("3.4-10", 1, [
      ["Margins are usually shown as percentages of revenue.", true, "Profit ÷ revenue."],
      ["Margins are always shown in dollars.", false, "They're percentages; profits are in dollars."]]),
    mc("3.4-11", 1, [
      { q: "Which costs come off revenue before gross profit?", a: ["The direct cost of the goods sold", "Like coffee beans and cups."],
        d: [["Interest", "That comes off much later."], ["Income taxes", "Those come off near the bottom."]] }]),
    mc("3.4-12", 1, [
      { q: "Store A sells $8 million a year and keeps $160,000 of profit. Store B, in the same business, sells $3 million and keeps $240,000. A friend says A is the better business because it sells more. What's missing?", a: ["Margins: B keeps 8 cents of each dollar, A only 2", "How much of each dollar a company keeps matters more than raw sales."],
        d: [["Nothing: more sales means a better business", "A keeps far less of each dollar."], ["Their share prices", "Price doesn't tell you which business is better run."]] }]),
    tf("3.4-13", 1, [
      ["Comparing a company's margins with its own past can show whether its costs are under control.", true, "Trends show direction."],
      ["A company's past margins tell you nothing useful.", false, "They're one of the best yardsticks."]]),
    gen("3.4-14", 1, function (R) {
      var rev = R.pick([200, 400, 500, 800, 1000]) * 1000, om = R.pick([5, 8, 10, 12, 15, 18, 20, 25]), op = rev * om / 100, right = om + "%";
      return { q: "Revenue is " + m(R, rev) + " and operating profit is " + m(R, op) + ". What's the operating margin?",
        a: [right, m(R, op) + " ÷ " + m(R, rev) + " = " + right + "."],
        d: R.uniq(right, [[k(rev / op) + "%", "That's upside down."], [(om * 2) + "%", "Check the division."], [(100 - om) + "%", "That's the costs' share."]]).slice(0, 3) };
    }),
    tf("3.4-15", 1, [
      ["A 25% margin means the company keeps 25 cents of each dollar of sales at that level of profit.", true, "That's what a margin measures."],
      ["A 25% margin means sales grew 25%.", false, "A margin is profit ÷ revenue, not growth."]]),
    mc("3.4-16", 1, [
      { q: "Store A sells $5 million a year and keeps $50,000 as profit. Store B sells $1 million and keeps $100,000. Which keeps more of each dollar?", a: ["Store B: 10 cents, against 1 cent", "$100,000 ÷ $1 million against $50,000 ÷ $5 million."],
        d: [["Store A, because it sells more", "It keeps only 1 cent per dollar."], ["They're the same", "Their margins differ."]] }]),

    // ---------- Level 2: Applied ----------
    sc("3.4-20", 2, [
      { s: "Sunny Cup's year one (in $ thousands): revenue 500, cost of goods sold 150, operating profit 90, net income 60.",
        p: [{ q: "What's the gross margin?", a: ["70%", "(500 − 150) ÷ 500."], d: [["30%", "That's the cost of goods' share."], ["18%", "That's the operating margin."]] },
            { q: "What's the operating margin?", a: ["18%", "90 ÷ 500."], d: [["12%", "That's the net margin."], ["70%", "That's the gross margin."]] },
            { q: "What's the net margin?", a: ["12%", "60 ÷ 500."], d: [["18%", "That's before interest and tax."], ["60%", "Divide by revenue."]] }] }]),
    gen("3.4-21", 2, function (R) {
      var rev = R.pick([1000, 2000, 4000, 5000]) * 1000, gm = R.pick([40, 50, 60, 70]), om = gm - R.pick([20, 25, 30]), nm = om - R.pick([3, 4, 5]);
      var which = R.pick(["gross", "operating", "net"]), val = { gross: gm, operating: om, net: nm }, right = val[which] + "%";
      var others = ["gross", "operating", "net"].filter(function (x) { return x !== which; });
      return { q: "Revenue " + m(R, rev) + "; cost of goods sold " + m(R, rev * (100 - gm) / 100) + "; running costs " + m(R, rev * (gm - om) / 100) + "; interest and tax " + m(R, rev * (om - nm) / 100) + ". What's the " + which + " margin?",
        a: [right, "The " + which + " margin is " + right + " (gross " + gm + "%, operating " + om + "%, net " + nm + "%)."],
        d: R.uniq(right, others.map(function (o) { return [val[o] + "%", "That's the " + o + " margin."]; }).concat([[(100 - val[which]) + "%", "That's the share that went on costs."]])).slice(0, 3) };
    }),
    tf("3.4-22", 2, [
      ["If a company's costs rise faster than its prices, its margins shrink.", true, "It keeps less of each dollar."],
      ["Rising costs always raise margins.", false, "They squeeze margins unless prices rise as fast."]]),
    gen("3.4-23", 2, function (R) {
      var aWins = Math.random() < 0.5, mW = R.pick([8, 10, 12, 15, 20]), mL = R.pick([2, 3, 4, 5]), revBig = R.pick([5, 8, 10, 20]) * 1e6, revSmall = R.pick([1, 2, 3]) * 1e6;
      // The winner (higher margin) is always the smaller company, so "the one with more sales" is never right
      var A = aWins ? [revSmall, mW] : [revBig, mL], Bc = aWins ? [revBig, mL] : [revSmall, mW], right = aWins ? "Company A" : "Company B";
      var why = "Net margin: A " + A[1] + "%, B " + Bc[1] + "%.";
      return { q: "Company A: sales " + R.big(A[0]) + ", net income " + R.big(A[0] * A[1] / 100) + ". Company B: sales " + R.big(Bc[0]) + ", net income " + R.big(Bc[0] * Bc[1] / 100) + ". Same industry. Which keeps more of each dollar of sales?",
        a: [right, why], d: [[aWins ? "Company B" : "Company A", why], ["The one with more sales", "More sales doesn't mean more profit per dollar."]] };
    }),
    mc("3.4-24", 2, [
      { q: "Revenue grew 10%, but gross margin fell from 40% to 32%. What happened to gross profit?", a: ["It fell, even though sales rose", "From 40 to 35.2 on every 100 of last year's sales: down 12%."],
        d: [["It rose 10%, like sales", "The margin fell too much."], ["It stayed the same", "It fell about 12%."]] }]),
    tf("3.4-25", 2, [
      ["Operating margin can be negative even when gross margin is positive.", true, "Running costs can eat all the gross profit."],
      ["If gross margin is positive, operating margin must be too.", false, "Running costs can exceed gross profit."]]),
    gen("3.4-26", 2, function (R) {
      var rev = R.pick([2, 5, 8, 10, 20, 50]) * 1e6, nm = R.pick([4, 5, 8, 10, 12, 15, 25]), right = R.big(rev * nm / 100);
      return { q: "A company's revenue is " + R.big(rev) + " and its net margin is " + nm + "%. What's its net income?",
        a: [right, R.big(rev) + " × " + nm + "% = " + right + "."],
        d: R.uniq(right, [[R.big(rev * (100 - nm) / 100), "That's the costs, not the profit."], [R.big(rev * nm / 10), "Check: " + nm + "% = " + (nm / 100) + "."], [R.big(rev), "That's revenue."]]).slice(0, 3) };
    }),
    mc("3.4-27", 2, [
      { q: "Airline A's operating margin is 12%; Airline B's is 4%. Similar airlines average 7%. Which reading is fairest?", a: ["A runs more profitably than its peers; B less so", "Compare with similar companies."],
        d: [["Both are bad: anything under 20% is weak", "Airlines' margins are judged against airlines."], ["B is better: lower margins mean lower fares", "Lower margins mean it keeps less of each dollar."]] }]),
    tf("3.4-28", 2, [
      ["A one-off gain below operating profit can lift net margin without changing operating margin.", true, "It shows up only further down."],
      ["One-off gains always show up in gross margin.", false, "They usually appear below operating profit."]]),
    mc("3.4-29", 2, [
      { q: "Why might a fast-growing company accept thin margins for a while?", a: ["It's spending heavily now to grow, hoping for higher profits later", "Growth spending squeezes today's margins."],
        d: [["Thin margins are always the goal", "Not for their own sake."], ["Margins don't matter to investors", "They matter a lot."]] }]),
    gen("3.4-30", 2, function (R) {
      var rev = R.pick([400, 500, 800, 1000, 2000]) * 1000, gm = R.pick([40, 50, 60]), gp = rev * gm / 100, run = Math.round(gp * R.pick([0.5, 0.6, 0.7, 0.8]) / 1000) * 1000, op = gp - run, right = m(R, op);
      return { q: "Revenue is " + m(R, rev) + ", the gross margin is " + gm + "% and running costs are " + m(R, run) + ". What's operating profit?",
        a: [right, "Gross profit " + m(R, gp) + " − running costs " + m(R, run) + " = " + right + "."],
        d: R.uniq(right, [[m(R, gp), "That's gross profit, before running costs."], [m(R, rev - run), "Take off the cost of goods first."], [m(R, gp + run), "Subtract running costs."]]).slice(0, 3) };
    }),
    tf("3.4-31", 2, [
      ["Interest costs don't affect operating margin.", true, "Interest comes below operating profit."],
      ["Interest is subtracted before operating profit.", false, "It comes after operating profit."]]),
    mc("3.4-32", 2, [
      { q: "A luxury handbag maker has a 70% gross margin; a discount store has 25%. What does that mostly reflect?", a: ["Different pricing power and business models, not which is the better investment", "Compare each with its own peers."],
        d: [["The handbag maker is always the better investment", "Margins are only one question."], ["The discount store is losing money", "A 25% gross margin can be healthy for a discounter."]] }]),
    tf("3.4-33", 2, [
      ["A small company can have higher margins than a much bigger rival.", true, "Size and margin are different things."],
      ["Bigger companies always have higher margins.", false, "Not always."]]),
    sc("3.4-34", 2, [
      { s: "Store A sells $10 million a year and keeps $100,000 of profit. Store B, in the same business, sells $2 million and keeps $300,000.",
        p: [{ q: "What's Store A's net margin?", a: ["1%", "$100,000 ÷ $10 million."], d: [["10%", "Check the division."], ["15%", "That's Store B."]] },
            { q: "What's Store B's net margin?", a: ["15%", "$300,000 ÷ $2 million."], d: [["1%", "That's Store A."], ["6.7%", "That's upside down, divided by 100."]] },
            { q: "What's the fairest conclusion?", a: ["B keeps far more of each dollar; ask whether that's repeatable", "Bigger sales didn't make A the better business."], d: [["A is better: it sells five times as much", "Sales aren't profit."], ["You can't compare stores in the same business", "That's exactly where comparing works."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.4-40", 3, function (R) {
      var v = R.pick([50, 60]), F = R.pick([300, 350]) * 1000, r = R.pick([10, 20]), rev = 1000000;
      var op = rev * (1 - v / 100) - F, nop = rev * (1 + r / 100) * (1 - v / 100) - F, ch = Math.round((nop - op) / op * 1000) / 10, right = ch + "%";
      return { q: "Revenue is $1,000,000. Costs that rise with sales are " + v + "% of revenue; fixed costs are " + m(R, F) + ". If revenue rises " + r + "%, by about how much does operating profit rise?",
        a: [right, "Operating profit goes from " + m(R, op) + " to " + m(R, nop) + ": up " + right + ". Fixed costs make profit swing more than sales (operating leverage)."],
        d: R.uniq(right, [[r + "%", "Profit grows faster than sales when some costs are fixed."], [(r * (1 - v / 100)) + "%", "Fixed costs don't rise, so profit grows faster, not slower."], [Math.round(ch / 2 * 10) / 10 + "%", "Recompute the new operating profit."]]).slice(0, 3) };
    }),
    mc("3.4-41", 3, [
      { q: "What is operating leverage?", a: ["High fixed costs make operating profit swing more than sales", "Sales up 10% can mean profit up much more, and down much more."],
        d: [["Borrowing money to buy assets", "That's financial leverage."], ["Using buybacks to lift EPS", "That's about share count."]] }]),
    tf("3.4-42", 3, [
      ["Two companies' gross margins can differ partly because they put different costs into cost of goods sold.", true, "Classification choices vary; read the notes."],
      ["Every company classifies its costs into cost of goods sold the same way.", false, "Choices vary between companies."]]),
    gen("3.4-43", 3, function (R) {
      var rev = R.pick([500, 800, 1000, 2000]) * 1000, om = R.pick([5, 10, 15, 20]), dam = R.pick([3, 5, 10]), right = (om + dam) + "%";
      return { q: "Revenue " + m(R, rev) + "; operating profit (EBIT) " + m(R, rev * om / 100) + "; depreciation and amortization " + m(R, rev * dam / 100) + ". What's the EBITDA margin?",
        a: [right, "(EBIT + D&A) ÷ revenue = " + right + "."],
        d: R.uniq(right, [[om + "%", "That's the operating margin; add back D&A."], [dam + "%", "That's D&A alone."], [Math.max(om - dam, 1) + "%", "D&A is added back, not subtracted."]]).slice(0, 3) };
    }),
    sc("3.4-44", 3, [
      { s: "Harbor Health: revenue $2.0 billion, up 25%. Gross margin 45% (last year 52%). Operating margin 6% (last year 11%).",
        p: [{ q: "What's this year's gross profit?", a: ["$900 million", "45% × $2.0 billion."], d: [["$1.04 billion", "That uses last year's 52%."], ["$120 million", "That's operating profit."]] },
            { q: "What's happening?", a: ["Sales are growing fast, but costs are growing faster", "It keeps less of each dollar."], d: [["Everything is improving", "Both margins fell."], ["Revenue is falling", "Revenue rose 25%."]] },
            { q: "Which question would you put to management first?", a: ["Why the cost of goods rose faster than prices", "Gross margin fell 7 points."], d: [["Why revenue grew", "Growth isn't the problem."], ["Why the share price moved", "Start with the business."]] }] }]),
    tf("3.4-45", 3, [
      ["Selling more of a lower-margin product can cut overall margin even if each product's own margin is unchanged.", true, "That's a mix shift."],
      ["Overall margin can't change unless some product's own margin changes.", false, "The mix of products matters too."]]),
    mc("3.4-46", 3, [
      { q: "Net margins of three similar retailers: 3.1%, 2.6% and 2.9%. Your company's: 4.5%. What's the right next question?", a: ["Is the extra margin repeatable, or a one-off?", "Check what's behind it before calling it better."],
        d: [["None: it's clearly the best", "It might be a one-off gain."], ["Why isn't it 25%, like a software company?", "Different business model."]] }]),
    gen("3.4-47", 3, function (R) {
      var F = R.pick([100, 200, 300, 400, 600]) * 1000, gm = R.pick([20, 25, 40, 50, 60]), be = F / (gm / 100), right = m(R, be);
      return { q: "A shop's fixed running costs are " + m(R, F) + " a year and its gross margin is " + gm + "%. What revenue does it need to break even?",
        a: [right, "Each dollar of sales leaves " + gm + " cents to cover fixed costs: " + m(R, F) + " ÷ " + (gm / 100) + " = " + right + "."],
        d: R.uniq(right, [[m(R, F * gm / 100), "Divide by the margin, don't multiply."], [m(R, F), "Each dollar of sales covers only " + gm + " cents."], [m(R, F / (1 - gm / 100)), "Use the gross margin, not the cost share."]]).slice(0, 3) };
    }),
    tf("3.4-48", 3, [
      ["Inflation can squeeze margins if a company can't raise prices as fast as its costs rise.", true, "Pricing power protects margins."],
      ["Inflation always widens margins.", false, "It squeezes them when costs outrun prices."]]),
    mc("3.4-49", 3, [
      { q: "Net margin rose from 8% to 10% while operating margin stayed at 15%. What's the likeliest cause?", a: ["Lower interest costs or a lower tax rate", "The change is below operating profit."],
        d: [["A higher gross margin", "Then operating margin would likely have moved."], ["Faster sales growth", "Growth alone doesn't change a margin."]] }]),
    gen("3.4-50", 3, function (R) {
      var old = R.pick([8.5, 10, 12.4, 15, 18.2]), ch = R.pick([-3.1, -1.5, -0.6, 0.8, 2.2]), nw = Math.round((old + ch) * 10) / 10, bp = Math.round(ch * 100);
      var sign = bp > 0 ? "+" : "−", right = sign + Math.abs(bp) + " basis points", pc = Math.round((nw / old - 1) * 1000) / 10;
      return { q: "Operating margin moved from " + old + "% to " + nw + "%. How big a change is that, in basis points (1 basis point = 0.01 percentage points)?",
        a: [right, "A " + Math.abs(ch) + "-point change = " + Math.abs(bp) + " basis points."],
        d: R.uniq(right, [[sign + Math.abs(Math.round(ch * 10)) + " basis points", "1 percentage point = 100 basis points."], [(pc > 0 ? "+" : "−") + Math.abs(pc) + "%", "That's the percentage change in the margin, not the change in points."], [(sign === "+" ? "−" : "+") + Math.abs(bp) + " basis points", "Check the direction."]]).slice(0, 3) };
    }),
    tf("3.4-51", 3, [
      ["Moving everyday costs into \"one-off\" items can flatter a company's operating margin.", true, "Check what's being left out, and whether it recurs."],
      ["How a company classifies its costs can't affect its margins.", false, "Classification can flatter margins."]])
  ]);
})(window.P0Bank);
